import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl01-l01",
  title: "Mental models, the latticework and the map",
  summary:
    "What a mental model is (Craik), why Munger argued for a latticework of models from many fields, why a single favourite model distorts what you see (the law of the instrument), and why every model is a simplified map that must never be confused with the territory (Korzybski, Box).",
  minutes: 45,
  takeaway: "Every idea in your head is a simplified map; judge with several maps from different fields, and always ask what your favourite one leaves out.",
  apply: "Before your next steering or project meeting, write down the problem on the agenda and three lenses (for example engineering, incentives, people) with what each predicts. In the meeting, say the one-line three-lens version and note how the discussion changed.",
  objectives: [
    "You can state Craik's idea of a mental model and Munger's latticework in one sentence each, with origin and date.",
    "You can explain the law of the instrument and spot it in a meeting (including in yourself).",
    "You can use 'the map is not the territory' and 'all models are wrong, some are useful' correctly, with their real sources.",
    "You can run a three-lens check on a real decision: name at least three models from different fields and what each predicts.",
  ],
  concepts: [
    { id: "pl01.mental-model", name: "Mental model", description: "A small-scale internal representation of how part of the world works, used to predict and explain (Craik, 1943).", competency: "pl-thinking", related: ["pl01.latticework", "pl01.map-territory"] },
    { id: "pl01.latticework", name: "Latticework of mental models", description: "Munger's idea (USC Business School talk, 1994) that sound judgement comes from holding the big models of many disciplines and hanging experience on them, rather than relying on one field.", competency: "pl-thinking", related: ["pl01.mental-model", "pl01.law-of-instrument"] },
    { id: "pl01.law-of-instrument", name: "Law of the instrument", description: "Whoever holds one tool sees every problem as suited to it (Kaplan 1964; Maslow 1966; Munger's 'man with a hammer').", competency: "pl-thinking", related: ["pl01.latticework"] },
    { id: "pl01.map-territory", name: "The map is not the territory", description: "Korzybski (1931 talk, 1933 book): any representation leaves things out; it is useful only if its structure matches the reality that matters. Box: all models are wrong, some are useful.", competency: "pl-thinking", related: ["pl01.mental-model"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five ideas about thinking with models",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You already collect named laws and effects. The difference between a collector and a polymath is **use**: knowing which idea fits the situation in front of you, what it leaves out, and how to say it in one natural sentence. At the ministry you sit between engineers, finance people, lawyers and officials, each with their own favourite model. The person who can see a problem through several of those lenses, and say so calmly, is the person whose summary gets adopted.`,
        },
        {
          kind: "timeline",
          title: "Where the five ideas came from",
          events: [
            { year: 1893, label: "Lewis Carroll's mile-to-the-mile map", detail: "A joke about a perfect, useless map in *Sylvie and Bruno Concluded*." },
            { year: 1931, label: "Korzybski: the map is not the territory", detail: "Paper at a scientific meeting in New Orleans; book *Science and Sanity* in 1933." },
            { year: 1943, label: "Craik: the mind runs small-scale models", detail: "*The Nature of Explanation*, written in Cambridge during the Second World War." },
            { year: 1953, label: "Isaiah Berlin: the hedgehog and the fox", detail: "An essay on Tolstoy that gave Tetlock his two types of expert." },
            { year: 1964, label: "Kaplan: the boy with a hammer", detail: "*The Conduct of Inquiry*; Maslow's version followed in 1966." },
            { year: 1976, label: "Box: all models are wrong", detail: "The full 'but some are useful' wording came in 1979." },
            { year: 1994, label: "Munger's latticework talk", detail: "To business students at the University of Southern California." },
            { year: 2005, label: "Tetlock: foxes beat hedgehogs", detail: "*Expert Political Judgment*, about two decades of expert forecasts." },
          ],
          caption: "Read it left to right: a century of people, from a children's author to an investor, saying the same thing in different ways. Models are useful simplifications, and one model is not enough.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Second World War?",
          md: md`Several ideas in this module were born during it, so here is the frame. The **Second World War** (1939 to 1945) was the largest war in history. On one side were the **Axis** powers, mainly Nazi Germany, Italy and Japan; on the other the **Allies**, mainly Britain and its empire, the Soviet Union, the United States and China. It began when Germany invaded Poland in September 1939 and ended in 1945 with Germany's surrender in May and Japan's in August, after the United States dropped atomic bombs on Hiroshima and Nagasaki. Roughly 70 to 85 million people died. Governments drafted scientists into the war effort: radar, code-breaking, gunnery, operations research and the atomic bomb. That pressure to solve real problems fast shaped how many thinkers in this module worked.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Kenneth Craik?",
          md: md`**Kenneth Craik** (1914 to 1945) was a young Scottish psychologist and philosopher at the University of **Cambridge**, England. He wrote *The Nature of Explanation* in 1943, in the middle of the Second World War, while working on practical military problems such as how soldiers and pilots see, aim and tire. His idea that the brain builds a small working model of the world, and tests actions on it before acting, came decades before computers made the idea of 'simulation' familiar. He died in 1945, aged 31, after a cycling accident in Cambridge. Later cognitive scientists, notably **Philip Johnson-Laird** (a British psychologist who worked at Cambridge and then Princeton University in the United States), turned his short book into a whole research programme. That is why the term 'mental model' starts with him.`,
        },
        {
          kind: "md",
          md: md`### 1. Mental model

> **Memorise:** "A mental model is a small working copy of reality in your head that you run forward to predict what will happen."

- **Origin:** Kenneth **Craik**, a Scottish psychologist, in *The Nature of Explanation* (Cambridge University Press, 1943). He proposed that the mind carries a "small-scale model" of external reality and of its own possible actions, and tries out alternatives on the model before acting. Philip Johnson-Laird developed the idea in *Mental Models* (1983).
- **Why it holds:** acting in the real world is slow and costly; simulating it is cheap. An engineer who pictures current as water in a pipe is running a model. So is a director who expects a contractor to slow down once the advance payment is spent.
- **Evidence strength:** **solid** as a description of cognition (a large research programme on reasoning with mental models). The popular claim that "learning 100 models makes you wise" is **not tested**: treat it as practitioner advice.
- **Limits:** a model is only as good as its fit. A wrong model run confidently is worse than no model, because it feels like knowledge.
- **Example:** you predict that a PV tender will attract fewer bids if the bid bond is raised. You did not run the tender twice: you ran a model of bidder behaviour.
- **Say it well:** "My mental model here is simple: if we make bidding more expensive, fewer people bid. Does anyone see it differently?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Charlie Munger, and what is Berkshire Hathaway?",
          md: md`**Charlie Munger** (1924 to 2023) was an American lawyer turned investor. For about 45 years he was the partner and vice chairman of **Warren Buffett** at **Berkshire Hathaway**, a company based in Omaha, Nebraska, in the middle of the United States. Buffett took control of it in 1965 when it was a failing textile mill and turned it into one of the world's largest companies, owning insurers, a railway, energy utilities and large stakes in firms such as Coca-Cola and Apple. Munger was famous for blunt, funny talks on how to think, drawing on psychology, biology, physics and history rather than only finance. His 1994 talk was given to students at the **University of Southern California** (USC), a private university in Los Angeles. He died in November 2023, a few weeks before turning 100.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Philip Tetlock and Isaiah Berlin?",
          md: md`**Philip Tetlock** (born 1954) is a Canadian-American psychologist, now at the University of Pennsylvania. Starting in the 1980s, during the **Cold War** (the long rivalry, from about 1947 to 1991, between the United States and the Soviet Union, fought through arms races and proxy wars rather than direct battle), he asked several hundred experts to make tens of thousands of checkable predictions about politics and economics, then scored them years later. Most experts did little better than simple rules. **Isaiah Berlin** (1909 to 1997) was a philosopher born in Riga (today Latvia, then part of the Russian Empire) who fled the Russian Revolution as a child and taught at Oxford. His 1953 essay borrowed a line from the ancient Greek poet Archilochus: 'the fox knows many things, but the hedgehog knows one big thing.' Tetlock used Berlin's two animals to name his two kinds of thinker.`,
        },
        {
          kind: "md",
          md: md`### 2. The latticework of mental models

> **Memorise:** "Hang your experience on the big models from many disciplines, not on one."

- **Origin:** Charlie **Munger** (Berkshire Hathaway vice chairman), in a talk at the University of Southern California business school in 1994, later printed as "A Lesson on Elementary, Worldly Wisdom" in *Poor Charlie's Almanack* (edited by Peter Kaufman, 2005). He said you need models from many disciplines, arrayed on a "latticework", and that roughly 80 or 90 important models carry most of the load.
- **Why it holds:** real problems do not respect university departments. A tender has engineering, economics (incentives), psychology (bias in evaluation committees) and law in it at once. Each model catches errors the others miss.
- **Evidence strength:** **mixed, but supportive.** There is no experiment on the latticework itself. The closest evidence is Philip **Tetlock**'s *Expert Political Judgment* (2005): over about two decades of forecasts, experts who drew on many ideas ("foxes", after Isaiah Berlin's essay *The Hedgehog and the Fox*, 1953) forecast better than experts who organised everything around one big idea ("hedgehogs").
- **Limits:** breadth without depth is trivia. Munger also insisted on mastering the basics of each model, and on staying inside your circle of competence (lesson 3).
- **Example:** a director asks why a contractor's schedule keeps slipping. Engineering says: the critical path. Economics says: the delay penalty is capped, so speed is not worth paying for. Psychology says: the planning fallacy. All three are true, and the fix needs all three.
- **Say it well:** "I tried looking at this from three angles: the technical one, the incentives, and plain human optimism. They point the same way."`,
        },
        {
          kind: "explain",
          prompt: "Why would an expert who draws on many ideas forecast better than one who organises everything around one big idea?",
          answer: "One big idea makes confident predictions that fit the idea, even when the situation is different. Several ideas give several predictions; when they disagree, the fox becomes more cautious, and when they agree, the forecast is more likely to be right. Each model catches errors the others miss, so the mix is better calibrated. This is why Tetlock's foxes beat the hedgehogs.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Abraham Kaplan and Abraham Maslow?",
          md: md`Two American scholars of the 1960s, a decade when the social sciences in the United States were growing fast and arguing about their methods. **Abraham Kaplan** (1918 to 1993) was a philosopher, born in Odessa (then in the Russian Empire, today in Ukraine) and raised in the United States; *The Conduct of Inquiry* (1964) was a widely used book on how to do research in the behavioural sciences, and his hammer line was a warning to researchers who pick a method first and a question second. **Abraham Maslow** (1908 to 1970) was a psychologist, best known for his 'hierarchy of needs' (1943), the pyramid from food and safety up to self-fulfilment that management courses still teach. Both were criticising their own fields: experts, not amateurs, are the ones most tempted by one favourite tool.`,
        },
        {
          kind: "md",
          md: md`### 3. The law of the instrument (the man with a hammer)

> **Memorise:** "If the only tool you have is a hammer, everything looks like a nail."

- **Origin:** Abraham **Kaplan** wrote in *The Conduct of Inquiry* (1964): "Give a small boy a hammer, and he will find that everything he encounters needs pounding." Abraham **Maslow** wrote in *The Psychology of Science* (1966) that it is tempting, if the only tool you have is a hammer, to treat everything as if it were a nail. Munger called it "man with a hammer" syndrome.
- **Why it holds:** familiar tools are cheap to use and make us feel competent, so we reach for them first and reframe the problem to fit them. Professional training deepens the groove.
- **Evidence strength:** **solid as an observation** (related findings on functional fixedness and the Einstellung effect, where a learned method blocks a better one). The aphorism itself is not a measured law.
- **Limits:** sometimes the hammer really is the right tool. Specialists are valuable precisely because they have a very good hammer. The problem is having only one.
- **Example:** a finance analyst treats every project as an NPV question; an engineer treats every delay as a technical problem; a lawyer treats every dispute as a contract clause. In a steering committee you can hear all three at once.
- **Say it well:** "I might be the man with a hammer here, since I am an engineer, so let me ask finance how they see it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Alfred Korzybski?",
          md: md`**Alfred Korzybski** (1879 to 1950) was born into a noble family in Warsaw, at a time when Poland did not exist as a state and Warsaw belonged to the Russian Empire. He trained as an engineer. In the **First World War** (1914 to 1918, fought mainly between Germany and Austria-Hungary on one side and France, Britain and Russia on the other) he served in the Russian army, was wounded, and was sent to North America on military business. He stayed in the United States and spent the rest of his life on what he called **general semantics**: how the words and models we use shape, and distort, what we think. He founded an institute for it in Chicago in 1938. The **AAAS** (American Association for the Advancement of Science, founded 1848) is the largest scientific society in the United States, so the 1931 meeting was a serious scientific audience.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Lewis Carroll and Jorge Luis Borges?",
          md: md`Two fiction writers who made the map point as a joke. **Lewis Carroll** was the pen name of Charles Dodgson (1832 to 1898), a mathematics lecturer at Oxford in Victorian England, when Britain ruled the largest empire of the age. He is famous for *Alice's Adventures in Wonderland* (1865). In a later novel, a character boasts that his country made a map 'on the scale of a mile to the mile', which was never unfolded because farmers complained it would block the sunlight. **Jorge Luis Borges** (1899 to 1986) was an Argentine writer from Buenos Aires, known for very short stories full of puzzles about infinity, libraries and mirrors; he later directed Argentina's national library while going blind. His one-paragraph story describes an empire whose mapmakers built a map as big as the empire itself, which later generations left to rot in the desert.`,
        },
        {
          kind: "md",
          md: md`### 4. The map is not the territory

> **Memorise:** "A map is not the territory it represents, but if correct, it has a similar structure, which is what makes it useful."

- **Origin:** Alfred **Korzybski**, Polish-American engineer and founder of general semantics. He presented the idea in a paper at a meeting of the American Association for the Advancement of Science in New Orleans in December 1931 and printed it in *Science and Sanity* (1933). Related: "the word is not the thing". Fiction made the same point: Lewis Carroll's map "on the scale of a mile to the mile" (*Sylvie and Bruno Concluded*, 1893) and Jorge Luis Borges's one-paragraph story "On Exactitude in Science" (1946), in which an empire's perfect 1:1 map is useless.
- **Why it holds:** a map is useful *because* it leaves things out. That means it is always wrong somewhere. Trouble starts when you forget which things it left out.
- **Evidence strength:** **solid** as a logical point; it is a principle, not an empirical finding.
- **Limits:** "the map is not the territory" is not an excuse to ignore maps. Without the model you have nothing to check reality against.
- **Example:** a PV yield report (the map) says 2,000 kWh/kWp; the plant (the territory) has dust storms, inverter trips and a grid that curtails at noon. A dashboard showing 100 % of KPIs green is a map; the contractor's site is the territory.
- **Say it well:** "The report is a good map, but let's go and look at the territory before we sign."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was George Box?",
          md: md`**George E. P. Box** (1919 to 2013) was an English statistician. He trained as a chemist, and during the Second World War, as a young soldier working on experiments, he found he needed statistics to make sense of the results and taught himself. After the war he worked for **Imperial Chemical Industries** (ICI), then one of Britain's biggest companies, designing experiments to improve chemical plants. He moved to the United States and in 1960 founded the statistics department at the University of Wisconsin in Madison. His career was spent building models of real industrial processes that had to work on a factory floor, not just in a textbook. That is why his famous line is practical: no model is exactly true, so the question is whether it is good enough to act on.`,
        },
        {
          kind: "md",
          md: md`### 5. All models are wrong, but some are useful

> **Memorise:** "All models are wrong, but some are useful." (George Box)

- **Origin:** the British statistician George E. P. **Box**. In "Science and Statistics" (*Journal of the American Statistical Association*, 1976) he wrote that since all models are wrong, the scientist cannot obtain a correct one by excessive elaboration. The famous wording "all models are wrong but some are useful" appears in his 1979 paper "Robustness in the strategy of scientific model building".
- **Why it holds:** same mechanism as Korzybski: simplification is the point. Box added the practical test: do not ask "is it true?" but "is it **illuminating and useful** for this decision?"
- **Evidence strength:** **solid** as methodology, and often **misused** as an excuse to defend a bad model ("all models are wrong anyway").
- **Limits:** "useful" is relative to a purpose. A model useful for a 20-year tariff decision may be useless for tomorrow's dispatch.
- **Example:** a simple levelised-cost spreadsheet is "wrong" (it ignores curtailment and grid costs) but useful for ranking bids. It is not useful for deciding where to connect the plant.
- **Say it well:** "It is a simplified model, like all of them; the question is whether it is good enough for this particular decision."`,
        },
        {
          kind: "explain",
          prompt: "Why is a map useful precisely because it is wrong somewhere, and what does Box add to Korzybski?",
          answer: "A map helps because it leaves out detail you do not need; a map with every detail would be as big and confusing as the land itself, as Carroll and Borges joked. But anything left out can be the thing that matters, so every map is wrong somewhere. Korzybski warns you not to confuse the two. Box adds the practical test: do not ask whether a model is true, ask whether it is useful for this particular decision.",
        },
        {
          kind: "md",
          md: md`### One table to remember the five

| Idea | Who and when | Evidence | One-line use |
|---|---|---|---|
| **Mental model** | Craik, 1943 | Solid (cognitive science) | "What is my model of what happens next?" |
| **Latticework** | Munger, USC talk 1994 | Mixed, supportive (Tetlock's foxes) | "Look at it from three fields." |
| **Law of the instrument** | Kaplan 1964, Maslow 1966 | Solid observation | "Am I just using my favourite hammer?" |
| **Map is not territory** | Korzybski, 1931 talk, 1933 book | Logical principle | "What did the report leave out?" |
| **All models are wrong** | Box, 1976 and 1979 | Solid methodology, often misused | "Useful for *this* decision?" |`,
        },
        {
          kind: "matrix",
          title: "Breadth and depth: four kinds of thinker",
          xAxis: ["Few models", "Many models"],
          yAxis: ["Shallow", "Deep"],
          cells: [
            { label: "The specialist (hedgehog)", detail: "One model, mastered. Excellent inside the field, blind outside it. The man with a hammer." },
            { label: "The latticework thinker (fox)", detail: "Many models, each understood well enough to know its limits. Munger's goal and yours." },
            { label: "The novice", detail: "Few models, loosely held. Learns fastest by mastering one field first." },
            { label: "The trivia collector", detail: "Many names, no mechanisms. Impressive at dinner, wrong in decisions." },
          ],
          caption: "The aim is the top-right: breadth of models, each with enough depth to know when it does not apply.",
        },
        {
          kind: "widget",
          widget: "concept-map",
          props: { module: "pl01" },
          caption: "How the ideas of this module connect: models, the tools for building them (first principles, inversion, second order) and the tools for checking them (razors, Feynman).",
        },
      ],
    },
    {
      layer: "applied",
      title: "The three-lens check, taken apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why is the rooftop solar uptake low? Three lenses on one question",
          given: md`Illustrative. A director asks you in a meeting: "We offered a rooftop solar scheme for homes. Why have so few households applied?" You have a few minutes to think. Your first instinct, as an engineer, is technical (panel efficiency, dust, heat).`,
          steps: [
            { md: md`**Name your hammer.** Your default model is technical. Say it to yourself: "I am about to explain this with engineering because that is what I know best." This is the law of the instrument, caught early.` },
            { md: md`**Lens 1, engineering:** is the system good enough? Yield in Kuwait is high, so the technology is probably not the main barrier. Prediction: if technology were the barrier, uptake would be low everywhere with the same panels. It is not, in sunnier markets with higher tariffs.` },
            { md: md`**Lens 2, economics (incentives):** what does a household gain? If grid electricity is heavily subsidised for homes, the saving per kWh is tiny, so the payback is very long regardless of how good the panels are. Prediction: uptake rises sharply where the household's price per kWh is higher.` },
            { md: md`**Lens 3, psychology (friction and defaults):** how many steps does a household take to apply? Each form, approval and site visit cuts the number who finish. Prediction: simplifying the process raises applications even with the same economics.` },
            { md: md`**Check the map against the territory.** Before presenting, ask: what data would distinguish these? Applications started versus completed (friction), uptake by tariff category (incentives), complaints about performance (technology).` },
            { md: md`**Say it well, in under 30 seconds:** "I see three possible reasons: the technology, the economics for the household, and the hassle of applying. My guess is the economics matter most, but we can test it quickly: how many people started the application and did not finish?"` },
          ],
          result: md`Three lenses from three fields turned an engineer's instinct into a balanced answer with a test. Notice that you did not need to name Munger or Maslow: the models did the work, and the names stayed in your head.`,
        },
        {
          kind: "explain",
          prompt: "In the rooftop solar example, why was the first step to name your own hammer before looking through other lenses?",
          answer: "Your default lens (engineering) feels like the obvious explanation, so you would reach for it without noticing. Naming it out loud turns an invisible habit into one hypothesis among several. Only then do the economic and psychological lenses get a fair hearing, each with its own prediction and test.",
        },
        {
          kind: "md",
          md: md`### Drill: name the lenses (say each answer out loud in under 20 seconds)

| Situation | Lens 1 | Lens 2 | Lens 3 |
|---|---|---|---|
| A contractor keeps missing monthly reports | Process (no template, no owner) | Incentives (no penalty, no payment link) | Psychology (reports feel pointless if nobody replies) |
| A startup's pilot customer will not sign the contract | Product (did it work?) | Economics (is the value bigger than the price?) | Organisation (who signs, and what is their risk?) |
| Your cousin's restaurant is busy but loses money | Accounting (costs per cover) | Pricing (price vs value) | Operations (waste, staffing peaks) |
| Attendance at a ministry training is low | Timing (clashes with peak work) | Incentives (counts for nothing) | Social proof (nobody senior goes) |

For each, finish the sentence: "My default lens would be ..., so let me also check ...".`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using models without sounding like a textbook",
      blocks: [
        {
          kind: "md",
          md: md`### Where this shows up in your week

- **Ministry meetings:** when people argue, they are often running different models without saying so. Naming the models ("you are looking at it as a cost question, he is looking at it as a schedule question") calms the room and makes you the integrator.
- **Investors and founders:** investors love a founder who can say what their own model leaves out. "Our model assumes the tariff stays flat; if it rises, the case gets better, not worse."
- **Diwaniya and family:** the same skill sounds like good judgement, not theory. Never say "according to Munger's latticework". Say "there are a few ways to look at it".

**Story first, name second, and often no name at all.** Bring in a named idea only when the listener would enjoy it or when it saves time ("the map is not the territory" is short and widely known).`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Name-dropping.** Quoting models to win an argument makes you sound pretentious and invites someone to test whether you really understand them.
- **The new hammer.** After learning a model you see it everywhere. Within a month of learning about incentives, every problem looks like an incentive problem.
- **Treating the map as truth.** Defending a spreadsheet's output against what the site engineer saw yesterday.
- **"All models are wrong" as a shield.** Using Box to excuse a model that fails the one test that matters: is it useful for this decision?`,
        },
        {
          kind: "checklist",
          title: "Before you give a view on a non-trivial problem",
          items: [
            "What is my default lens (my hammer)?",
            "Which two other fields would see this differently, and what would each predict?",
            "What does my model (report, spreadsheet, dashboard) leave out?",
            "Is the model good enough for this decision, or only for a different one?",
            "What single piece of data would tell the lenses apart?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl01-l01-p1",
            type: "short",
            prompt: md`Pick a real decision you face this month (at the ministry, in a venture, or in the family). Write what you would say in a meeting or conversation, in about 120 to 180 words, that: (1) names your default lens honestly; (2) looks at the problem through at least two other lenses from different fields and says what each predicts; (3) names one thing your main map (report, plan, spreadsheet) leaves out; (4) ends with a concrete test or next step. Do not name any thinker unless it would sound natural.`,
            rubric: [
              "Names a real, specific decision and the speaker's default lens.",
              "Uses at least two further lenses from genuinely different fields (for example economics, psychology, law, operations), each with a concrete prediction.",
              "Identifies something specific the main model or document leaves out (map vs territory).",
              "Ends with a testable next step or a piece of data that would distinguish the explanations.",
              "Sounds natural and spoken: short sentences, no lecturing, no name-dropping.",
            ],
            modelAnswer: md`"We need to decide whether to extend the consultant's contract for the PV feasibility study by three months. My instinct, as an engineer, is to look at the technical work: is the yield analysis finished? It mostly is. But two other angles matter. From the incentive side, the consultant is paid by time, so an extension rewards slowness; a fixed-price extension for named deliverables would change that. From the organisational side, part of the delay is ours: they waited six weeks for our grid data. If we ignore that, we blame them for our gap. And the progress report we are looking at shows hours spent, not what is finished, so it is a map that leaves out the one thing we care about. My proposal: we agree a short extension at a fixed price for three named deliverables, and we commit to sending the grid data by a date we control."`,
            explanation: md`A strong answer is honest about the default lens, uses real alternatives with predictions, and turns the analysis into a decision.`,
            concepts: ["pl01.latticework", "pl01.law-of-instrument", "pl01.map-territory"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl01-r1", "pl01-r2", "pl01-r3", "pl01-r4", "pl01-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl01-l01-q1",
      type: "mcq",
      prompt: "Who first described the mind as carrying a 'small-scale model' of external reality, and when?",
      options: ["Charlie Munger, 1994", "Kenneth Craik, 1943", "Alfred Korzybski, 1933", "Daniel Kahneman, 2011"],
      answer: 1,
      explanation: md`Craik, *The Nature of Explanation* (1943). Munger popularised the latticework of models in 1994; Korzybski wrote about maps and territories.`,
      concepts: ["pl01.mental-model"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl01-l01-q2",
      type: "mcq",
      prompt: "What is the best available evidence that drawing on many models improves judgement?",
      options: [
        "Munger's investment returns",
        "A randomised trial of people taught 100 mental models",
        "Tetlock's long-run study in which 'foxes' who drew on many ideas forecast better than single-idea 'hedgehogs'",
        "Craik's experiments in 1943",
      ],
      answer: 2,
      explanation: md`Tetlock's *Expert Political Judgment* (2005) is the closest systematic evidence. One investor's track record is an anecdote, and no trial of "learning 100 models" exists.`,
      concepts: ["pl01.latticework"],
      difficulty: 2,
    },
    {
      id: "pl01-l01-q3",
      type: "multi",
      prompt: "Which statements about 'all models are wrong, but some are useful' are accurate? (Select all that apply.)",
      options: [
        "It comes from the statistician George Box",
        "The exact 'but some are useful' wording appears in his 1979 paper",
        "It means any model is as good as any other",
        "The right test is whether the model is useful for the specific decision",
        "It was coined by Korzybski",
      ],
      answer: [0, 1, 3],
      explanation: md`Box, 1976 ("all models are wrong") and 1979 (the full wording). It is a test of usefulness for a purpose, not permission to use a bad model.`,
      concepts: ["pl01.map-territory"],
      difficulty: 2,
    },
    {
      id: "pl01-l01-q4",
      type: "decision",
      prompt: md`In a steering committee, the finance representative says the delay is "purely a cash-flow problem", the engineer says it is "purely a design problem", and both are getting irritated. What do you say?`,
      options: [
        { text: "\"Actually, according to Munger's latticework, you are both wrong.\"", score: 0.1, feedback: "Name-dropping, and it insults both of them." },
        { text: "\"I think you are both right, and looking at different parts of it. If design changes are delaying payments and late payments are slowing design, the two feed each other. Can we put both on one timeline?\"", score: 1, feedback: "You name both lenses, connect them and propose a concrete step, without theory." },
        { text: "Stay quiet and let the chair decide.", score: 0.3, feedback: "Safe, but you had the integrating view and did not offer it." },
        { text: "Side with the engineer, since you are an engineer too.", score: 0.1, feedback: "The law of the instrument in action." },
      ],
      explanation: md`The latticework is most useful when you use it to integrate other people's models, in plain language.`,
      concepts: ["pl01.latticework", "pl01.law-of-instrument"],
      difficulty: 2,
    },
    {
      id: "pl01-l01-q5",
      type: "order",
      prompt: "Order these by date of origin, earliest first.",
      items: [
        "Lewis Carroll's mile-to-the-mile map (1893)",
        "Korzybski's 'the map is not the territory' talk (1931)",
        "Craik's small-scale model (1943)",
        "Kaplan's boy with a hammer (1964)",
        "Box's 'all models are wrong' (1976)",
        "Munger's latticework talk at USC (1994)",
      ],
      explanation: md`1893, 1931, 1943, 1964, 1976, 1994. Dates are worth memorising: they anchor the ideas when you mention them.`,
      concepts: ["pl01.map-territory", "pl01.mental-model", "pl01.law-of-instrument", "pl01.latticework"],
      difficulty: 1,
    },
    {
      id: "pl01-l01-q6",
      type: "mcq",
      prompt: "A consultant's dashboard shows every KPI green, but the site engineer reports cracked foundations. Which idea fits best?",
      options: ["Law of the instrument", "The map is not the territory", "Latticework of models", "Occam's razor"],
      answer: 1,
      explanation: md`The dashboard is a map that leaves out what matters. Go and look at the territory.`,
      concepts: ["pl01.map-territory"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl01-l01-f1", front: "Mental model (Craik, 1943)", back: "A small working copy of reality in your head that you run forward to predict what will happen.", concepts: ["pl01.mental-model"] },
    { id: "pl01-l01-f2", front: "Latticework of mental models: who, where, when?", back: "Charlie Munger, talk at the USC business school, 1994 ('A Lesson on Elementary, Worldly Wisdom').", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f3", front: "Munger: how many models carry most of the load?", back: "About 80 or 90 important models.", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f4", front: "Evidence for breadth of models", back: "Tetlock, Expert Political Judgment (2005): foxes (many ideas) forecast better than hedgehogs (one big idea).", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f5", front: "Law of the instrument: Kaplan's 1964 version", back: "Abraham Kaplan, The Conduct of Inquiry (1964): \"Give a small boy a hammer, and he will find that everything he encounters needs pounding.\"", concepts: ["pl01.law-of-instrument"] },
    { id: "pl01-l01-f6", front: "The map is not the territory: who and when?", back: "Alfred Korzybski, AAAS meeting paper 1931, published in Science and Sanity (1933).", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f7", front: "Korzybski's full sentence", back: "A map is not the territory it represents, but if correct, it has a similar structure to the territory, which accounts for its usefulness.", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f8", front: "All models are wrong, but some are useful", back: "George Box: 'all models are wrong' 1976; full wording 1979. Test: useful for this decision?", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f9", front: "The perfect 1:1 map story", back: "Borges, 'On Exactitude in Science' (1946); earlier Lewis Carroll's mile-to-the-mile map (1893).", concepts: ["pl01.map-territory"] },
    { id: "pl01-l01-f10", front: "Say it well: the three-lens line", back: "\"There are a few ways to look at this: the technical side, the incentives, and the human side.\"", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f11", front: "Law of the instrument: Maslow's 1966 version", back: "Abraham Maslow, The Psychology of Science (1966): if the only tool you have is a hammer, it is tempting to treat everything as if it were a nail.", concepts: ["pl01.law-of-instrument"] },
    { id: "pl01-l01-f12", front: "Why does drawing on models from several fields beat relying on one?", back: "Real problems mix engineering, money, psychology and law; each model catches errors the others miss, so their combined forecast is better calibrated.", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f13", front: "When does the latticework fail?", back: "When breadth has no depth: knowing many model names without their mechanisms and limits is trivia, not judgement.", concepts: ["pl01.latticework"] },
    { id: "pl01-l01-f14", front: "At the ministry, where does the law of the instrument bite?", back: "In steering committees: finance sees every delay as cash flow, engineers as design, lawyers as a contract clause. Ask: am I just using my own hammer?", concepts: ["pl01.law-of-instrument"] },
  ],
};

export default lesson;
