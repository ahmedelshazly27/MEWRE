import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl18-l01",
  title: "What a computer is: Turing, algorithms and complexity",
  summary:
    "Alan Turing's 1936 idea of a machine that follows rules on a tape, why one universal machine can imitate every other (the reason your phone runs any app), the limit he proved (some questions no program can answer), and the practical limit that matters more: how the work an algorithm needs grows with the size of the problem, in plain Big O words, with P versus NP.",
  minutes: 30,
  takeaway:
    "A computer is a universal rule-follower: anything that can be written as precise steps it can do, but some problems cannot be solved at all and many cannot be solved fast.",
  apply:
    "Pick one slow, repeated task at work (a report, a reconciliation, a search through files). Write its steps as a numbered recipe, then ask: how does the effort grow if the input doubles? Note whether it grows linearly, faster, or explodes.",
  objectives: [
    "You can explain what a Turing machine is and why a universal machine means one computer can run any program.",
    "You can state what the halting problem shows and why it is a limit on all computers, not just today's.",
    "You can compare linear, n log n, quadratic and exponential growth with real numbers and say which problems become infeasible.",
    "You can say in one sentence what the P versus NP question asks and why it matters for security and planning.",
  ],
  concepts: [
    { id: "pl18.turing-machine", name: "Turing machine", description: "Turing's 1936 model of computation: a head reading and writing symbols on an unlimited tape, following a finite table of rules. Anything a modern computer can compute, a Turing machine can compute (given time and tape).", competency: "pl-tech", related: ["pl18.universal-machine", "pl18.halting-problem"] },
    { id: "pl18.universal-machine", name: "Universal machine and the stored program", description: "One Turing machine can read the description of any other machine from its tape and imitate it. This is why a single general-purpose computer, loaded with different software, can do word processing, games and grid simulations.", competency: "pl-tech", related: ["pl18.turing-machine"] },
    { id: "pl18.halting-problem", name: "The halting problem (undecidability)", description: "Turing proved that no program can decide, for every program and input, whether that program will eventually stop. Some well-defined questions have no algorithmic answer at all.", competency: "pl-tech", related: ["pl18.turing-machine"] },
    { id: "pl18.big-o", name: "Big O and the growth of work", description: "How the steps an algorithm needs grow with input size n: constant, log n, n, n log n, n squared, 2 to the n. Growth rate beats raw speed once problems get large.", competency: "pl-tech", related: ["pl18.p-vs-np", "pl18.moore-law"] },
    { id: "pl18.p-vs-np", name: "P versus NP", description: "The open question whether every problem whose answer can be checked quickly can also be solved quickly. Most experts believe not; much of cryptography and hard scheduling rests on that belief.", competency: "pl-tech", related: ["pl18.big-o"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Turing's machine and what it cannot do",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every week someone at the ministry or in a startup pitch says "the system will optimise it" or "AI will figure it out". Knowing what a computer fundamentally is lets you ask the two questions that cut through: **can this be written as precise steps at all?** and **how does the work grow as the problem gets bigger?** A dispatch schedule for a whole grid, a tender evaluation, a route for maintenance crews: some are easy for computers, some are provably hard, and the difference is not about buying a faster server.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

Your phone was not built to run the app you downloaded yesterday. Its designers never heard of it. Yet it runs it perfectly. A washing machine cannot become a calculator by downloading something, but a computer can become a calculator, a map, a camera editor or a chess player. **Why is one machine able to do everything?** The answer was worked out in 1936, before any electronic computer existed, by a 24-year-old mathematician thinking about a question in pure logic.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Alan Turing?",
          md: md`**Alan Turing** (1912 to 1954) was a British mathematician at Cambridge. In 1936 he answered a question posed by the German mathematician **David Hilbert** in 1928: is there a mechanical method that can decide whether any mathematical statement is provable? To answer it, Turing first had to define what "mechanical method" means, and he did it by imagining a machine. During the **Second World War** (1939 to 1945, Britain and its allies against Nazi Germany, Italy and Japan) he worked at **Bletchley Park**, the secret British codebreaking centre, where he led work on breaking the German Enigma cipher used for naval messages. In 1952 he was prosecuted for homosexuality, then illegal in Britain; he died in 1954. The British government apologised in 2009 and he received a royal pardon in 2013.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the Turing machine

| | |
|---|---|
| **Statement to memorise** | "A computer is a machine that follows a finite list of rules, reading and writing symbols one at a time. Nothing more is needed to compute anything that can be computed." |
| **The picture** | An endless paper **tape** divided into squares, each holding a symbol (say 0, 1 or blank). A **head** looks at one square. The machine is in one of a few **states**. A **rule table** says: "in state A, if you read 1, write 0, move right, go to state B." That is all. |
| **Why it works** | Turing analysed what a human clerk does when calculating with pencil and paper: look at a few symbols, change one, move attention, remember what stage you are at. He stripped this down to the simplest possible version and argued it loses nothing. |
| **Evidence strength** | **Solid as mathematics.** That *every* effective method can be done by such a machine is the **Church-Turing thesis** (named also after the American logician Alonzo Church, who reached the same limit by a different route in 1936): not a theorem (you cannot prove a definition of "effective"), but every model of computation proposed since 1936 has turned out to be equivalent or weaker. |
| **Limits** | A model of *what* can be computed, not *how fast*. Real computers have finite memory and real time limits. |
| **Say it well** | "Turing showed in 1936 that a machine that just reads, writes and moves along a tape can compute anything computable. Every laptop is a fast version of that." |`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the universal machine

Turing's second step was the bold one. A machine's rule table is itself just a list of symbols, so it can be **written on the tape**. Turing described a **universal machine** that reads the description of any other machine from its tape and then behaves exactly like it.

That is the idea of **software**: the hardware stays the same, the program is data you load. In 1945 the mathematician John von Neumann's report on the EDVAC computer in the United States described the **stored-program** design in which programs sit in the same memory as data, and almost every computer since has followed it.

| | |
|---|---|
| **Canonical example** | Your phone runs a banking app, a game and a prayer-times app on the same chip. |
| **Example from your world** | The SCADA servers in a control centre run grid monitoring today and could run a load-forecasting model tomorrow, with no change to the hardware, only to the software. |
| **Non-example** | A mechanical thermostat or an old calculator with fixed wiring: it does one job and cannot be reprogrammed by feeding it a new description. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was John von Neumann?",
          md: md`**John von Neumann** (1903 to 1957) was a Hungarian-born mathematician who moved to the United States in the 1930s and worked at the Institute for Advanced Study in Princeton. During the Second World War he worked on the American atomic bomb project, which needed enormous calculations. In 1945 he wrote a report on the design of **EDVAC**, one of the first electronic computers, then being built at the University of Pennsylvania. The report described a machine that keeps its program in the same memory as its data, so changing the program means loading new data rather than rewiring. That **von Neumann architecture** is still the basic layout of nearly every computer. Others on the project (J. Presper Eckert and John Mauchly) contributed to the design, and the credit is debated by historians.`,
        },
        {
          kind: "explain",
          prompt: "Why does Turing's universal machine explain why your phone can run an app its designers never imagined?",
          answer: "Because a program is just data: a description of rules. A universal machine reads any such description and imitates the machine it describes. The phone's hardware is a (very fast) universal machine, so any new app is just a new description to load, not a new machine to build.",
        },
        {
          kind: "md",
          md: md`### Idea 3: the halting problem, a limit on every computer

| | |
|---|---|
| **Statement to memorise** | "No program can look at every possible program and input and always say correctly whether it will eventually stop or run forever." |
| **Origin** | Turing's 1936 paper. (The name "halting problem" was given later; Turing phrased it differently.) It answered Hilbert: no general mechanical method decides all of mathematics. |
| **Why it holds (sketch)** | Suppose a perfect checker H existed. Build a contrary program C that asks H about *itself* and does the opposite: if H says "C halts", C loops forever; if H says "C loops", C halts. Whatever H answers about C is wrong. So H cannot exist. |
| **Evidence strength** | **Proven.** It is a theorem, true for any computer, however fast, now or in the future. |
| **Limits** | It is about a checker that works for *all* programs. For particular programs, we often can tell. Software tools that check code for bugs do useful work; they just cannot be perfect for everything. |
| **Say it well** | "Turing proved there are questions no computer will ever answer in general, like whether an arbitrary program will finish. That is why no tool can promise to find every bug." |`,
        },
        {
          kind: "explain",
          prompt: "In your own words, why can a perfect 'will it halt?' checker not exist?",
          answer: "If it existed, you could write a program that asks the checker about itself and then does the opposite of the prediction. The checker would then be wrong about that program whatever it said. A checker that must be wrong somewhere is not perfect, so the assumption fails.",
        },
        { kind: "sources", refs: ["pl18-r1", "pl18-r2"] },
      ],
    },
    {
      layer: "applied",
      title: "How work grows: algorithms and complexity",
      blocks: [
        {
          kind: "md",
          md: md`### Idea 4: Big O, or how the work grows

An **algorithm** is a precise recipe for a task. Two recipes can give the same answer with wildly different effort. Computer scientists describe effort by how the number of steps grows with the size of the input, $n$, ignoring constant factors. This is **Big O** notation.

| Growth | Name | Plain example | Steps for $n = 1{,}000{,}000$ |
|---|---|---|---|
| $O(1)$ | constant | Look up a meter reading by its exact account number in a well-built index | 1 |
| $O(\log n)$ | logarithmic | Find a name in a sorted list by halving it each time (binary search) | about 20 |
| $O(n)$ | linear | Read every invoice once to total them | 1 million |
| $O(n \log n)$ | "n log n" | Sort the invoices efficiently (merge sort) | about 20 million |
| $O(n^2)$ | quadratic | Compare every invoice with every other to find duplicates naively | 1 trillion |
| $O(2^n)$ | exponential | Try every subset of $n$ items | impossible beyond about $n = 60$ |

The lesson: **at scale, the growth rate matters more than the speed of the machine.** A computer 1,000 times faster turns a quadratic job only about 32 times bigger ($\sqrt{1000} \approx 32$), and an exponential job only about 10 items bigger ($2^{10} \approx 1000$).`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Steps needed as the problem grows",
          xKey: "n",
          xLabel: "Input size n",
          yLabel: "Steps (thousands)",
          series: [
            { key: "linear", label: "n" },
            { key: "nlogn", label: "n log2 n" },
            { key: "quad", label: "n squared" },
          ],
          data: [
            { n: 10, linear: 0.01, nlogn: 0.03, quad: 0.1 },
            { n: 20, linear: 0.02, nlogn: 0.09, quad: 0.4 },
            { n: 40, linear: 0.04, nlogn: 0.21, quad: 1.6 },
            { n: 60, linear: 0.06, nlogn: 0.35, quad: 3.6 },
            { n: 80, linear: 0.08, nlogn: 0.51, quad: 6.4 },
            { n: 100, linear: 0.1, nlogn: 0.66, quad: 10 },
          ],
          caption: "Computed values. Already at n = 100 the quadratic curve needs 10,000 steps against 100 for the linear one. An exponential curve (2 to the n) would need about 10 to the power 30 steps at n = 100 and cannot be drawn on this scale.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Finding duplicate invoices: quadratic versus n log n",
          given: md`A finance audit must find duplicate entries among $n = 1{,}000{,}000$ invoices. A computer does about $10^9$ simple steps per second. Method A compares every pair ($\approx n^2$ steps). Method B sorts first and then checks neighbours ($\approx n\log_2 n$ steps).`,
          steps: [
            { md: md`**Method A:** $n^2 = (10^6)^2 = 10^{12}$ steps. Time $= 10^{12}/10^9 = 1{,}000$ s, about 17 minutes.` },
            { md: md`**Method B:** $\log_2(10^6) \approx 19.9$, so $n\log_2 n \approx 10^6 \times 19.9 \approx 2\times10^7$ steps. Time $= 2\times10^7/10^9 = 0.02$ s.` },
            { md: md`**Ratio:** $1{,}000/0.02 = 50{,}000$ times faster, from a better recipe, on the same machine.` },
            { md: md`**Scale it up:** at 100 million invoices, A needs $10^{16}$ steps, about 116 days; B needs about $2.7\times10^9$ steps, under 3 seconds.` },
          ],
          result: md`Choosing the algorithm changed the answer from "an afternoon" (or "four months") to "instantly". When a vendor says a job needs bigger servers, ask first whether the method scales badly.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: binary search and brute-force routes",
          given: md`(a) A sorted list holds 1,000,000 customer names; binary search halves it at each step. (b) A crew must visit 20 substations once each and return; brute force checks every round trip, of which there are $19!/2$.`,
          steps: [
            { md: md`(a) Steps needed $= \log_2(1{,}000{,}000)$, rounded up.` },
            { md: md`$\log_2(10^6) = 19.9$, so **20 steps**.`, hidden: true, check: { prompt: "Binary search steps for 1,000,000 sorted names", answer: 20, tolerance: { abs: 0.5 }, unit: "steps" } },
            { md: md`(b) $19! = 1.216\times10^{17}$, so the number of distinct round trips is $19!/2$.` },
            { md: md`$19!/2 \approx 6.1\times10^{16}$ routes. At $10^9$ routes per second, $6.1\times10^7$ s.`, hidden: true, check: { prompt: "Years to check every route at a billion routes per second (1 year = 3.15e7 s)", answer: 1.9, tolerance: { abs: 0.1 }, unit: "years" } },
          ],
          result: md`About 20 steps for the search, about 1.9 years for the brute-force tour. Add one more substation and the tour takes about 20 times longer. That is why route planning software uses clever shortcuts and accepts good, not perfect, answers.`,
        },
        {
          kind: "md",
          md: md`### Idea 5: P versus NP

| | |
|---|---|
| **Statement to memorise** | "If a proposed answer can be **checked** quickly, can it always be **found** quickly? Nobody knows." |
| **The two classes** | **P**: problems a computer can solve in polynomial time (like $n^2$ or $n^3$, which stays manageable). **NP**: problems where a proposed answer can be checked in polynomial time. Every P problem is in NP. The question is whether NP is bigger. |
| **Example** | A sudoku: checking a filled grid is fast; finding the solution for huge grids seems to need search that explodes. Same for the best route for a crew, or the best timetable for exams. |
| **Evidence strength** | **Open problem.** Formalised in 1971; one of the seven Millennium Prize Problems announced by the Clay Mathematics Institute in 2000, with USD 1 million for a solution. Most experts believe P is not equal to NP, but there is no proof. |
| **Why it matters** | Online banking encryption relies on problems believed to be hard to solve but easy to check. Many planning problems in energy (scheduling which power units run each hour, called unit commitment) are in the hard family, so planners use approximations. |
| **Non-example** | A problem that is slow only because the data is big (totalling a billion meter readings) is linear: big but easy. Hard in the P versus NP sense means the work explodes with size. |
| **Say it well** | "It is the famous P versus NP question: is every problem that is easy to check also easy to solve? If yes, most of our encryption would break. Nobody has proved it either way." |`,
        },
        {
          kind: "explain",
          prompt: "Why can a computer a thousand times faster still not solve a large exponential problem?",
          answer: "Because each extra item doubles the work in a 2-to-the-n problem. A thousand times more speed buys only about ten more items, since 2 to the 10 is about 1,000. The growth rate swamps any constant speed-up, so the fix must come from a better method or an approximate answer.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using these ideas in conversation and decisions",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"A faster computer can solve anything."** No: undecidable problems cannot be solved at all, and exponential ones stay out of reach at scale.
- **"Turing invented the computer."** He defined computation and the universal machine and later designed a computer (the ACE); many people built the first machines. Say "the theory of the computer".
- **"Big O tells you the running time."** It tells you how time grows. A worse-growing method can be faster on small inputs.
- **"NP means not polynomial."** It means *nondeterministic polynomial*: answers can be checked in polynomial time.
- **"The halting problem means software cannot be tested."** It means no tool can be perfect for all programs. Testing still finds most bugs that matter.`,
        },
        {
          kind: "ask",
          title: "Questions to ask when a vendor proposes an optimisation system",
          items: [
            "Is the problem solved exactly or approximately? If approximately, how far from the best can the answer be?",
            "How does the run time grow when we double the number of plants, crews or tenders?",
            "What happens if the solver hits its time limit: does it return the best answer found so far?",
            "Which part is truly hard, and which is just a lot of data?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl18-l01-p1",
            type: "short",
            prompt: md`A colleague says: "Once we buy a powerful enough computer, the system will find the perfect maintenance schedule for all 40 substations and 12 crews." Write a short, friendly reply (80 to 130 words) that uses the ideas of this lesson to set realistic expectations and suggests what to ask for instead.`,
            rubric: [
              "Explains that some scheduling and routing problems grow exponentially, so speed alone does not solve them at scale.",
              "Uses a concrete number or comparison (doubling per extra item, or a thousand-fold speed-up giving only about ten more items).",
              "Distinguishes a perfect (optimal) answer from a good approximate answer and recommends the latter.",
              "Suggests a practical question or requirement (how far from optimal, time limits, how run time grows).",
              "Friendly, non-condescending tone, about 80 to 130 words.",
            ],
            modelAnswer: md`"Good idea to use software for it, but a bigger computer will not be the key. Scheduling 12 crews across 40 substations belongs to a family of problems where the number of possible plans explodes: each extra job can double the options. A machine a thousand times faster only handles about ten more choices. So no one finds the perfect schedule for problems like this; good solvers find a very good one quickly. What we should ask the vendor is how close to the best their answer usually gets, what happens when it hits its time limit, and how run time grows when we add substations. That tells us far more than the server size."`,
            explanation: md`The strong answer moves from "speed is not the fix" to "approximations are normal" to "what to ask", which is the useful part for a project manager.`,
            concepts: ["pl18.big-o", "pl18.p-vs-np"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl01-l02", note: "Fermi estimates help you judge whether a computation is a second, a day or a century of work before anyone builds it." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl18-l01-q1",
      type: "mcq",
      prompt: "What did Turing's universal machine show?",
      options: [
        "That computers can eventually solve every mathematical problem",
        "That one machine, given the description of any other machine as data, can imitate it",
        "That electronic computers are faster than mechanical ones",
        "That a machine can think like a human",
      ],
      answer: 1,
      explanation: md`A program is just a description that can be stored and read. A universal machine reads it and behaves like the machine described: the idea behind software and the stored-program computer.`,
      concepts: ["pl18.universal-machine"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl18-l01-q2",
      type: "mcq",
      prompt: "A start-up claims its tool 'detects every infinite loop in any program before it runs'. Which idea shows the claim cannot be true in general?",
      options: ["Moore's law", "The halting problem", "The Church-Turing thesis", "Big O notation"],
      answer: 1,
      explanation: md`Turing proved that no program can decide for all programs and inputs whether they halt. A tool can catch many loops, but not all.`,
      concepts: ["pl18.halting-problem"],
      difficulty: 1,
    },
    {
      id: "pl18-l01-q3",
      type: "numeric",
      prompt: md`A quadratic algorithm ($n^2$ steps) takes 4 seconds for 10,000 records. Roughly how many seconds will it take for 40,000 records?`,
      answer: 64,
      tolerance: { rel: 0.05 },
      unit: "s",
      explanation: md`Input grows 4 times, so steps grow $4^2 = 16$ times: $4 \times 16 = 64$ s.`,
      concepts: ["pl18.big-o"],
      difficulty: 2,
    },
    {
      id: "pl18-l01-q4",
      type: "order",
      prompt: "Order these growth rates from slowest-growing to fastest-growing as n becomes large.",
      items: ["log n", "n", "n log n", "n squared", "2 to the n"],
      explanation: md`Logarithmic, linear, n log n, quadratic, exponential. The last is the one that makes problems infeasible at scale.`,
      concepts: ["pl18.big-o"],
      difficulty: 1,
    },
    {
      id: "pl18-l01-q5",
      type: "mcq",
      prompt: "Which statement about P versus NP is accurate?",
      options: [
        "It was solved in 2000 and the prize was awarded.",
        "It asks whether every problem whose answer can be checked quickly can also be solved quickly; it is still open.",
        "NP stands for 'not polynomial', the problems no computer can solve.",
        "It is about whether computers can halt.",
      ],
      answer: 1,
      explanation: md`It is one of the Clay Millennium Problems (announced 2000), still unsolved. NP means answers can be checked in polynomial time.`,
      concepts: ["pl18.p-vs-np"],
      difficulty: 2,
    },
    {
      id: "pl18-l01-q6",
      type: "decision",
      prompt: md`An analytics contractor says a load-forecast pipeline that took 2 hours on 1 year of data will take "about 20 hours" on 10 years of data. You suspect it compares every reading with every other. What do you do?`,
      options: [
        { text: "Accept 20 hours: ten times the data, ten times the time.", score: 0.2, feedback: "That assumes linear growth. If the method is quadratic, 10 times the data means about 100 times the time: roughly 200 hours." },
        { text: "Ask how run time grows with data size and whether a sort-based or indexed method can replace the pairwise comparison.", score: 1, feedback: "Right: the growth rate decides feasibility, and a better algorithm often beats more hardware by orders of magnitude." },
        { text: "Buy a server ten times faster.", score: 0.3, feedback: "It helps only by a constant factor and does not fix a method that grows quadratically." },
      ],
      explanation: md`Ask about growth first. Quadratic growth turns 10 times the data into about 100 times the work.`,
      concepts: ["pl18.big-o"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl18-l01-f1", front: "What is a Turing machine, in one sentence?", back: "A head that reads and writes symbols on an unlimited tape, following a finite rule table: Turing's 1936 model of all computation.", concepts: ["pl18.turing-machine"] },
    { id: "pl18-l01-f2", front: "Who defined the theoretical computer, and when?", back: "Alan Turing, in his 1936 paper 'On Computable Numbers', at Cambridge.", concepts: ["pl18.turing-machine"] },
    { id: "pl18-l01-f3", front: "Why can one computer run any app (Turing's universal machine)?", back: "Because a program is data: a universal machine reads any machine's description and imitates it.", concepts: ["pl18.universal-machine"] },
    { id: "pl18-l01-f4", front: "What does the halting problem prove?", back: "No program can decide, for every program and input, whether it will eventually stop.", concepts: ["pl18.halting-problem"] },
    { id: "pl18-l01-f5", front: "Halting problem: why does a perfect checker fail?", back: "A program that asks the checker about itself and does the opposite makes any answer wrong.", concepts: ["pl18.halting-problem"] },
    { id: "pl18-l01-f6", front: "Big O: what does it describe?", back: "How the work an algorithm needs grows with input size n, ignoring constant factors.", concepts: ["pl18.big-o"] },
    { id: "pl18-l01-f7", front: "Binary search through 1,000,000 sorted names: about how many steps?", back: "About 20 (log2 of a million is 19.9).", concepts: ["pl18.big-o"] },
    { id: "pl18-l01-f8", front: "A computer 1,000 times faster gains how much on a 2-to-the-n problem?", back: "Only about 10 more items, because 2 to the 10 is about 1,000.", concepts: ["pl18.big-o"] },
    { id: "pl18-l01-f9", front: "P versus NP in one question", back: "If an answer can be checked quickly, can it always be found quickly? Still unproven.", concepts: ["pl18.p-vs-np"] },
    { id: "pl18-l01-f10", front: "At the ministry, where would exponential complexity bite?", back: "Scheduling which power units run each hour (unit commitment) or routing crews: planners use good approximate solvers, not perfect answers.", concepts: ["pl18.p-vs-np", "pl18.big-o"] },
  ],
};

export default lesson;
