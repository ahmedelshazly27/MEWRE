import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl03-l01",
  title: "Two systems and their shortcuts: System 1 and 2, anchoring, availability",
  summary:
    "Most judgements are made fast, by intuition, and are usually good enough. Learn the System 1 and System 2 vocabulary (and its limits), the heuristics and biases programme of Tversky and Kahneman, and the two shortcuts you will meet in every meeting: anchoring on the first number and judging likelihood by what comes easily to mind.",
  minutes: 45,
  takeaway:
    "Fast intuition answers hard questions by swapping in easy ones; before you accept a number, ask who said it first and what comparable cases actually came to.",
  apply:
    "In your next meeting where someone gives a delay, cost or price estimate, write down your own reference-class number before discussion, then ask calmly what comparable cases took. Note whether the range of the discussion moved.",
  objectives: [
    "You can state what System 1 and System 2 mean, where the terms come from, and why they are a useful metaphor rather than two parts of the brain.",
    "You can explain the difference between a heuristic and a bias, and give the main criticism of the biases programme.",
    "You can recognise anchoring in a negotiation, an estimate or a tender, and de-anchor a discussion out loud.",
    "You can recognise the availability heuristic and replace a vivid example with a base rate.",
  ],
  concepts: [
    { id: "pl03.system-1-2", name: "System 1 and System 2", description: "Dual-process vocabulary: System 1 is fast, automatic and effortless intuition; System 2 is slow, effortful, deliberate reasoning that checks System 1 only when it is engaged. Terms from Stanovich and West (2000), popularised by Kahneman (2011).", competency: "pl-psychology", related: ["pl03.heuristics-biases"] },
    { id: "pl03.heuristics-biases", name: "Heuristics and biases", description: "A heuristic is a mental shortcut that answers a hard question by substituting an easier one; a bias is the systematic, predictable error the shortcut produces in some conditions (Tversky and Kahneman, 1974).", competency: "pl-psychology", related: ["pl03.system-1-2", "pl03.anchoring", "pl03.availability"] },
    { id: "pl03.anchoring", name: "Anchoring", description: "Numerical estimates are pulled towards a number seen or heard first, even an irrelevant one, because adjustment away from it is insufficient and the anchor makes consistent information easier to recall.", competency: "pl-psychology", related: ["pl03.heuristics-biases"] },
    { id: "pl03.availability", name: "Availability heuristic", description: "Judging how frequent or likely something is by how easily examples come to mind; vivid, recent, emotional or heavily reported events are overestimated.", competency: "pl-psychology", related: ["pl03.heuristics-biases"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Fast and slow thinking, and four ideas to know",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`At the ministry, the first number spoken in a meeting (a contractor's delay estimate, a bid price, a director's guess) quietly sets the range everyone argues within. In a diwaniya, the story that everyone heard last week decides what people think is common. If you can name these shortcuts calmly and offer a better reference point, you sound like the clearest thinker in the room without lecturing anyone.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Tversky and Kahneman?",
          md: md`**Daniel Kahneman** (1934 to 2024) was born in Tel Aviv and spent his childhood in France, where his Jewish family lived in hiding during the German occupation in the Second World War. **Amos Tversky** (1937 to 1996) was born in Haifa. Both became psychologists at the **Hebrew University of Jerusalem**, and they started working together in 1969.

At that time economics was built on the "rational agent": a person who weighs probabilities correctly and maximises his own interest. Psychology was studying the mind as a kind of computer. Tversky and Kahneman asked a simple question: when real people judge chances and sizes, what do they actually do? Their answers, written over about fifteen years, created the field now called **behavioural economics**. Both later moved to universities in North America. Their friendship and partnership are the subject of Michael Lewis's book *The Undoing Project* (2016).`,
        },
        {
          kind: "md",
          md: md`### The big picture

In 1974 **Amos Tversky** and **Daniel Kahneman** published "Judgment under uncertainty: heuristics and biases" in *Science*. Their claim was modest and powerful: people answer hard questions about probability and size with a few **heuristics** (shortcuts), which work most of the time but fail in **predictable** ways. Predictable is the key word. Random errors cancel out; systematic errors do not, so they can be studied, anticipated and corrected. Kahneman received the 2002 Nobel memorial prize in economics for this work; Tversky had died in 1996 and the prize is not awarded posthumously.

Below are the four ideas of this lesson, each in the same seven-part format you will use for every idea in this track.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the \"Nobel prize in economics\"?",
          md: md`Alfred Nobel, the Swedish inventor of dynamite, left his fortune for prizes in physics, chemistry, medicine, literature and peace, first awarded in 1901. Economics was not on his list. In 1968 Sweden's central bank, the **Sveriges Riksbank**, created the "Prize in Economic Sciences in Memory of Alfred Nobel", first given in 1969 and awarded with the other Nobel prizes. That is why careful writers call it the Nobel **memorial** prize. Kahneman, a psychologist, shared it in 2002 with the economist Vernon Smith. It mattered because it showed that economics had accepted psychology's evidence about how people really decide.`,
        },
        {
          kind: "timeline",
          title: "The story of this lesson in dates",
          events: [
            { year: 1969, label: "Tversky and Kahneman begin working together", detail: "At the Hebrew University of Jerusalem." },
            { year: 1974, label: "\"Heuristics and biases\" paper in Science", detail: "Representativeness, availability, anchoring." },
            { year: 1996, label: "Tversky dies" },
            { year: 2000, label: "Stanovich and West name System 1 and System 2" },
            { year: 2002, label: "Kahneman receives the Nobel memorial prize" },
            { year: 2011, label: "Thinking, Fast and Slow published" },
            { year: 2014, label: "Many Labs 1 replication project", detail: "Anchoring replicates strongly." },
            { year: 2017, label: "Kahneman admits the priming chapter relied on weak studies" },
          ],
          caption: "Anchor dates: 1974 for the biases programme, 2011 for the book, the 2010s for the replication crisis.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Stanovich, West and Frederick?",
          md: md`Three researchers who come after Tversky and Kahneman and are named below. **Keith Stanovich** (long at the University of Toronto) and **Richard West** (James Madison University, in Virginia) are American psychologists who studied why some people reason better than others. In 2000 they needed neutral names for the two kinds of thinking that many theories described, and chose the deliberately bland "System 1" and "System 2". **Shane Frederick**, a decision researcher then at MIT, published the three-question **Cognitive Reflection Test** in 2005. It became famous because it is short and because many students at top universities fail it. These names matter because the System 1 and 2 vocabulary is often credited to Kahneman alone; he popularised it, they coined it.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the replication crisis?",
          md: md`In the early 2010s psychologists began repeating famous experiments with larger samples, and many results did not come back. In 2015 a project of about 270 researchers, the **Open Science Collaboration**, repeated 100 published psychology studies; only about a third gave a clear result again. **Many Labs 1** (2014) ran 13 classic effects in dozens of labs at once: most held, and anchoring was among the strongest. The casualties included **priming**: the idea that tiny cues (reading words about old age) change behaviour (walking more slowly), from John Bargh's 1996 study, which Stéphane Doyen and colleagues failed to repeat in 2012. The causes were small samples and the pressure to publish surprising findings. For you the lesson is simple: a famous study is not the same as a solid one, so this track tells you the evidence strength of every idea.`,
        },
        {
          kind: "md",
          md: md`### 1. System 1 and System 2

> **Memorise:** "System 1 is fast, automatic intuition; System 2 is slow, effortful reasoning, and it is lazy: it checks System 1 only when something forces it to."

- **Origin:** dual-process theories go back decades; the neutral labels **System 1** and **System 2** were proposed by psychologists **Keith Stanovich and Richard West** (2000). **Kahneman** made them famous in *Thinking, Fast and Slow* (2011).
- **Why it holds:** deliberate reasoning uses limited working memory and attention, so the mind defaults to quick pattern matching and engages effortful checking only when an error signal, high stakes or a clear request triggers it. Kahneman's slogan for the result is **WYSIATI**, "what you see is all there is": System 1 builds the most coherent story from the information at hand and does not ask what is missing.
- **Evidence strength:** **mixed as a theory, solid as a description.** The observation that quick intuitive answers differ from reflective ones is robust (Shane Frederick's Cognitive Reflection Test, 2005, is the classic demonstration). But Kahneman himself called the two systems "fictitious characters", not brain regions, and some researchers (for example Kruglanski and Gigerenzer, 2011) argue intuition and deliberation run on the same rules. Separately, several **priming** studies that the book presented as strong evidence failed to replicate; in 2017 Kahneman publicly acknowledged he had relied too much on underpowered studies in that chapter.
- **Limits:** intuition is not the enemy. Experts with years of fast, clear feedback (a chess master, an experienced firefighter, a control-room operator) have reliable System 1 in their domain. Intuition fails where feedback is slow, rare or noisy: investment, hiring, project duration, politics.
- **Example:** the bat and ball puzzle (Frederick, 2005): "A bat and a ball cost USD 1.10 in total. The bat costs USD 1.00 more than the ball. How much does the ball cost?" The answer that jumps to mind, 10 cents, is wrong. A large share of students, even at top universities, give it.
- **Say it well:** "My gut says yes, but this is exactly the kind of question where my gut has never had feedback. Let me check the numbers."`,
        },
        {
          kind: "explain",
          prompt: "Why can a chess master trust his fast intuition about a position, while a director should not trust his fast intuition about how long a new power plant will take?",
          answer: "Intuition is pattern recognition learned from feedback. The chess master has played thousands of games and found out quickly, every time, whether his instinct was right, so his System 1 has been trained on honest data. A director sees only a few plants built in his career, the feedback comes years later and is mixed with many other causes, so his gut has never been properly corrected. Where feedback is fast and clear, trust intuition; where it is slow, rare or noisy, engage System 2.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Gerd Gigerenzer?",
          md: md`**Gerd Gigerenzer** (born 1947) is a German psychologist who for many years directed a research centre on decision-making at the **Max Planck Institute for Human Development** in Berlin (the Max Planck Society is Germany's leading network of research institutes). From the 1990s he became the best-known critic of the Tversky and Kahneman programme. His argument is not that the experiments are wrong, but that calling heuristics "biases" misses why they exist: in a messy, uncertain world, simple rules of thumb are often the smart choice. The debate between the two camps is one of the most useful in this field, because it teaches you to ask in which environment a shortcut works.`,
        },
        {
          kind: "md",
          md: md`### 2. Heuristics and biases

> **Memorise:** "A heuristic answers a hard question by quietly answering an easier one; a bias is the predictable error that substitution produces."

- **Origin:** Tversky and Kahneman, *Science*, 1974, naming three heuristics: **representativeness**, **availability**, and **anchoring and adjustment**. Kahneman and Frederick (2002) later described the common mechanism as **attribute substitution**.
- **Why it holds:** "How likely is this contractor to finish on time?" is hard. "How competent did he seem in the meeting?" is easy. System 1 answers the easy question and hands the result to the hard one without telling you.
- **Evidence strength:** **solid for the core effects**, with a real debate about interpretation. **Gerd Gigerenzer** and colleagues argue that many heuristics are **ecologically rational**: in uncertain, data-poor environments simple rules can beat complex models, and some "biases" shrink when problems are stated as natural frequencies ("3 out of 100") rather than percentages.
- **Limits:** "bias" is not a synonym for "stupid". A shortcut that is wrong in a laboratory puzzle can be right in the environment it evolved for. The useful question is always: is this a situation where the shortcut's cues are valid?
- **Example:** interviewers who judge a candidate's future performance by how fluent and likeable they are in 30 minutes are substituting "did I enjoy this conversation?" for "will this person deliver?".
- **Say it well:** "I think we are answering an easier question than the one we were asked. We know he presents well; we do not yet know whether he delivers."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who took anchoring out of the laboratory?",
          md: md`After the 1974 paper, other researchers asked whether anchoring was only a trick played on students. In 1987 **Gregory Northcraft and Margaret Neale**, American business-school professors, gave real estate agents in Arizona a tour of a house with different "listing prices" (the seller's asking price) and found their valuations followed the listing price, while the agents denied using it. In Germany, **Fritz Strack and Thomas Mussweiler** explained the memory mechanism in the 1990s, and **Birte Englich**, working with them, ran experiments in the 2000s with experienced German judges and prosecutors. These studies matter because they show that expertise and professional pride do not switch the effect off.`,
        },
        {
          kind: "md",
          md: md`### 3. Anchoring

> **Memorise:** "The first number on the table pulls every later estimate towards it, even when everyone knows it is arbitrary."

- **Origin:** Tversky and Kahneman (1974). They spun a wheel of fortune, rigged to stop at 10 or 65, then asked people whether the percentage of African countries in the United Nations was higher or lower than that number, and then for their estimate. Median estimates were **25 %** after seeing 10 and **45 %** after seeing 65.
- **Why it holds:** two mechanisms. **Insufficient adjustment**: people start at the anchor and move away until they reach a plausible value, then stop too early. **Selective accessibility** (Strack and Mussweiler): considering the anchor makes anchor-consistent facts easier to recall.
- **Evidence strength:** **solid.** Anchoring was one of the most robust effects in the large multi-lab replication project Many Labs 1 (Klein and colleagues, 2014). Field studies show it in experts: estate agents' valuations moved with the listing price (Northcraft and Neale, 1987), and in experiments by Englich, Mussweiler and Strack (2006) experienced judges' sentences moved with a number from a die roll.
- **Limits:** effects weaken when the anchor is obviously absurd, when people have precise knowledge, and when there is strong feedback. A counter-anchor (a well-grounded alternative number) reduces it.
- **Example:** in a negotiation the first offer is a strong predictor of the final price. In a project review, the contractor's "about two months' delay" becomes the frame, and the debate is whether it is 6 or 10 weeks, never whether it is 6 months.
- **Say it well:** "Before we discuss that figure, can we look at what similar projects actually took? I do not want the first number we heard to set the range."`,
        },
        {
          kind: "explain",
          prompt: "Everyone saw the wheel of fortune stop at 65 by chance. How, then, could that number raise their estimate of African countries in the UN?",
          answer: "Asking \"higher or lower than 65?\" makes people start their thinking at 65. They then adjust downwards until the answer feels plausible and stop too early, because the edge of the plausible range is reached first from the anchor's side. While testing 65 they also call up facts that fit a high number (many countries, a big continent), which makes a high estimate feel right. Neither step feels like being influenced, which is why knowing the anchor is random does not protect you.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Lichtenstein and Schwarz?",
          md: md`**Sarah Lichtenstein** worked with Paul Slovic and Baruch Fischhoff at **Decision Research**, a small institute in Eugene, Oregon, founded in the 1970s to study how the public judges risk. This was the era of fierce debates in the United States about nuclear power, pesticides and car safety, and they wanted to know why public fears did not match death statistics. Their 1978 study comparing estimated and actual causes of death came from that work. **Norbert Schwarz**, a German-born social psychologist later at the University of Michigan and the University of Southern California, showed in 1991 that it is the feeling of ease, not the number of examples, that drives the judgement.`,
        },
        {
          kind: "md",
          md: md`### 4. The availability heuristic

> **Memorise:** "We judge how common something is by how easily examples come to mind, so vivid and recent beats frequent and boring."

- **Origin:** Tversky and Kahneman, "Availability: a heuristic for judging frequency and probability", *Cognitive Psychology*, 1973. In one study people judged that more English words start with K than have K as the third letter; the reverse is true, but words are easier to search by their first letter.
- **Why it holds:** ease of retrieval is normally a decent cue for frequency. It breaks when retrieval is driven by something other than frequency: drama, recency, media coverage, personal experience.
- **Evidence strength:** **solid in direction**, with refinements. Lichtenstein and colleagues (1978) found people overestimate dramatic causes of death (accidents, homicide, tornadoes) and underestimate quiet ones (diabetes, stroke). Later work (Schwarz and colleagues, 1991) showed that it is the *feeling* of ease that matters: asked for 12 examples of their own assertive behaviour, people found it hard and rated themselves less assertive than people asked for 6.
- **Limits:** when you have real frequency data, or experience with honest feedback, availability matters less. And sometimes what is memorable is memorable because it is important.
- **Example:** after a widely reported fire at a battery storage site, a committee may rate fire as the top storage risk, while the less dramatic, more frequent problems (augmentation cost, availability shortfalls) get less attention.
- **Say it well:** "That case is memorable, but is it typical? Do we have the numbers for how often it happens?"`,
        },
        {
          kind: "flow",
          title: "How a fast judgement goes wrong, and where to catch it",
          steps: [
            { label: "Hard question", detail: "How long will this project really slip?" },
            { label: "System 1 substitutes", detail: "Uses the contractor's figure (anchor) or the last case you remember (availability)" },
            { label: "Coherent story", detail: "WYSIATI: the answer feels complete, nothing seems missing" },
            { label: "Checkpoint", detail: "Stakes high, feedback poor? Then engage System 2" },
            { label: "System 2 check", detail: "Base rate, reference class, a counter-anchor, ask what is missing" },
          ],
          caption: "The point is not to distrust every intuition; it is to know which questions deserve the checkpoint.",
        },
        {
          kind: "md",
          md: md`### The four ideas at a glance

| Idea | One line | Evidence | Antidote |
|---|---|---|---|
| **System 1 / System 2** | Fast intuition, lazy checker | Description solid; "two systems" a metaphor; priming chapter weak | Ask: is this a domain where my intuition gets feedback? |
| **Heuristics and biases** | Easy question replaces the hard one | Core effects solid; interpretation debated (Gigerenzer) | Name the question you are actually answering |
| **Anchoring** | First number pulls estimates | Solid, replicated (Many Labs 1) | Counter-anchor with a reference class |
| **Availability** | Easy to recall feels frequent | Solid in direction | Ask for the base rate |`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking intuition apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "De-anchoring a delay estimate in a project review",
          given: md`Illustrative. A PV contractor tells a ministry review meeting: "We expect about two months of delay because of late transformer delivery." The director asks you, "What do you think, is two months realistic?" You know of five comparable delayed equipment deliveries on past projects (illustrative): slips of 3, 4, 5, 7 and 9 months.`,
          steps: [
            { md: md`**Spot the anchor.** "Two months" came from the party with an interest in a small number. Every later estimate in the room will drift towards it unless a different reference point is offered.` },
            { md: md`**Name the real question.** Not "is it 6 or 10 weeks?" but "what is the distribution of slips for late transformer deliveries on projects like this?"` },
            { md: md`**Bring the reference class.** The five comparable cases: median $= 5$ months, mean $= (3+4+5+7+9)/5 = 5.6$ months, range 3 to 9 months.` },
            { md: md`**Ask what is missing (WYSIATI).** Has the transformer left the factory? Is a factory acceptance test scheduled? Is there a shipping slot? Without these, "two months" is a hope, not an estimate.` },
            { md: md`**Say it without attacking anyone:** "Two months is possible if the factory test is already booked. On comparable projects the slips we have seen ran from three to nine months, median about five. Could the contractor share the factory test date and shipping booking, so we can plan for the realistic case?"` },
          ],
          result: md`You replaced an interested anchor with an outside reference class (median about 5 months), and asked for the evidence that would justify the shorter number. The director now has a range to plan with, and the contractor has a polite reason to produce documents.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: catch System 1 in the act",
          given: md`Three items in the style of the Cognitive Reflection Test (Frederick, 2005). Answer each, then check. The point is to feel the wrong answer arrive first.`,
          steps: [
            { md: md`A bat and a ball cost USD 1.10. The bat costs USD 1.00 more than the ball. Let the ball cost $b$: then $b + (b + 1.00) = 1.10$.` },
            { md: md`$2b = 0.10$, so $b = 0.05$: the ball costs **USD 0.05**, not 0.10 (with a 0.10 ball the bat would cost 1.10 and the total 1.20).`, hidden: true, check: { prompt: "Price of the ball (USD)", answer: 0.05, unit: "USD", tolerance: { abs: 0.001 } } },
            { md: md`If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets? Each machine makes one widget in 5 minutes.` },
            { md: md`**5 minutes** (the intuitive answer, 100, copies the pattern of the numbers).`, hidden: true, check: { prompt: "Minutes for 100 machines to make 100 widgets", answer: 5, unit: "min", tolerance: { abs: 0 } } },
            { md: md`A patch of lily pads doubles in size every day and covers the lake in 48 days. On which day did it cover half the lake?` },
            { md: md`**Day 47**: it doubles from half to full on the last day (the intuitive answer is 24).`, hidden: true, check: { prompt: "Day the lake is half covered", answer: 47, unit: "day", tolerance: { abs: 0 } } },
          ],
          result: md`Each item has a fast answer that feels right and a slow answer that is right. Notice that the correct answer is easy to verify once you engage System 2: the failure is not ability, it is not checking.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using it in meetings, negotiations and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Where you will meet these shortcuts

| Setting | Anchor or availability trap | What you can say |
|---|---|---|
| **Tender evaluation** | The engineer's estimate or the first bid opened sets what "reasonable" looks like | "Let us compare each bid to the reference costs before we compare bids to each other." |
| **Contractor meeting** | The contractor's delay or cost figure is the first number heard | "What did comparable cases take? Can we see the documents behind that figure?" |
| **Salary or fee negotiation** | Whoever names a number first frames the range | Prepare your own well-grounded number and state it early, with the reason |
| **Investor meeting** | A recent spectacular failure or success in the sector dominates the risk discussion | "That case is real. Across the sector the base rate looks different; here is what we see." |
| **Diwaniya debate** | Last week's news story becomes "everyone is doing this" | "Is that common, or just the one we all heard about?" |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Lecturing.** "That's anchoring bias!" makes people defensive. Offer the better reference point instead of the label.
- **Believing you are immune.** Knowing about anchoring does not remove it; experts and judges show it. Use procedures (reference classes, independent estimates written before discussion), not willpower.
- **Treating every intuition as a bias.** Where you have real experience with feedback, your fast judgement may be the best data in the room.
- **Quoting the famous priming studies.** The "elderly words make you walk slowly" result (Bargh and colleagues, 1996) failed to replicate (Doyen and colleagues, 2012). Do not repeat it as fact.`,
        },
        {
          kind: "checklist",
          title: "Before you accept a number in a meeting",
          items: [
            "Who said it first, and do they have an interest in it being high or low?",
            "What is the reference class: what did comparable cases actually come to?",
            "Has everyone written down their own estimate before hearing the others?",
            "Is the example driving this view typical, or just recent and vivid?",
            "What information is missing that would change the answer?",
          ],
        },
        {
          kind: "feynman",
          prompt: "Your cousin in the diwaniya says: \"Kahneman proved we have two brains, a fast one and a slow one.\" Explain in your own words, in under a minute, what System 1 and System 2 really are, what the evidence supports and what it does not.",
          keyPoints: [
            "System 1 is fast, automatic intuition; System 2 is slow, effortful checking that is often not engaged.",
            "They are a metaphor (Kahneman's own word: characters), not two physical brain systems.",
            "The labels come from Stanovich and West; Kahneman popularised them in 2011.",
            "The difference between quick and reflective answers is well supported (for example the bat and ball puzzle).",
            "Some evidence in the book, especially on priming, failed to replicate, and Kahneman acknowledged it.",
            "Intuition is reliable where there is expertise with fast feedback, unreliable where feedback is poor.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl03-l01-p1",
            type: "short",
            prompt: md`Illustrative. In a ministry meeting on a delayed substation, a contractor's manager opens with: "Realistically we are looking at six weeks." The director turns to you: "You've seen these before. Is six weeks right?" Write exactly what you would say (60 to 90 seconds spoken), and then, in one line, name the shortcut you are protecting the meeting from.`,
            rubric: [
              "Does not accuse or label the contractor; tone is calm and constructive.",
              "Explicitly offers a reference class or comparable cases as a counter-anchor (illustrative numbers clearly framed).",
              "Asks for specific evidence that would support the shorter figure (dates, documents, test or shipping bookings).",
              "Gives the director something to plan with (a range or a realistic and a best case).",
              "Correctly names anchoring (and optionally WYSIATI or availability) in the final line.",
            ],
            modelAnswer: md`"Six weeks is possible, and I hope it's right. On the comparable substation delays I've seen, the slips were usually longer, typically three to five months once equipment was late. So it would help to see what makes this one different: has the factory test been scheduled, and is there a shipping date? If those are confirmed, six weeks is credible. If not, I'd suggest we plan internally for about four months and treat six weeks as the best case. Could we get those dates by Thursday?"

Shortcut: **anchoring** on the first number spoken by the party with an interest in it being small.`,
            explanation: md`A strong answer neither accepts nor attacks the anchor: it puts a second, better-grounded reference point on the table and asks for the evidence that would justify the first one.`,
            concepts: ["pl03.anchoring", "pl03.system-1-2"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl03-r1", "pl03-r4"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl03-l01-q1",
      type: "mcq",
      prompt: "Which statement about System 1 and System 2 is most accurate?",
      options: [
        "They are two anatomically separate brain systems discovered by Kahneman.",
        "They are a useful metaphor for fast intuitive versus slow effortful thinking; the labels come from Stanovich and West and were popularised by Kahneman.",
        "System 2 is always right and System 1 is always biased.",
        "The theory has been refuted by the replication crisis.",
      ],
      answer: 1,
      explanation: md`Kahneman called the systems characters in a story, not brain regions. The quick versus reflective difference is well supported; specific priming studies in the book failed to replicate, which is not the same as the framework being refuted. And intuition is often right, especially for experts with feedback.`,
      concepts: ["pl03.system-1-2"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl03-l01-q2",
      type: "numeric",
      prompt: md`In Tversky and Kahneman's 1974 wheel-of-fortune study, the median estimate of the percentage of African countries in the UN was 25 % after the anchor 10 and 45 % after the anchor 65. By how many percentage points did the higher anchor move the median?`,
      answer: 20,
      tolerance: { abs: 0 },
      unit: "percentage points",
      explanation: md`$45 - 25 = 20$ points, from a number everyone saw come from a wheel. That is the core finding: even an obviously irrelevant anchor shifts estimates.`,
      concepts: ["pl03.anchoring"],
      difficulty: 1,
    },
    {
      id: "pl03-l01-q3",
      type: "multi",
      prompt: "Which are examples of the availability heuristic? (Select all that apply.)",
      options: [
        "Rating fire as the top risk for battery storage right after a widely reported fire",
        "Judging that more words start with K than have K in third position",
        "Agreeing to a price close to the seller's first offer",
        "Believing a crime type is rising because it has been in the news every day this week",
        "Rating a candidate as competent because he is tall and well dressed",
      ],
      answer: [0, 1, 3],
      explanation: md`Availability is about ease of recall standing in for frequency. The first offer is anchoring; judging competence from appearance is the halo effect (lesson 4).`,
      concepts: ["pl03.availability"],
      difficulty: 1,
    },
    {
      id: "pl03-l01-q4",
      type: "decision",
      prompt: md`Illustrative. You chair a tender evaluation. The first bid opened is KWD 4.1 m, well below the engineer's estimate. Evaluators start describing later bids as "expensive". What do you do?`,
      options: [
        { text: "Let the discussion run; the lowest bid is the natural benchmark.", score: 0.1, feedback: "The first figure opened has become the anchor; later bids are being judged against it, not against value or the estimate." },
        { text: "Ask each evaluator to score every bid against the published criteria and the engineer's estimate independently, in writing, before any group discussion.", score: 1, feedback: "Independent written estimates against a common reference are the standard procedural defence against anchoring and against the loudest voice." },
        { text: "Tell the evaluators they are suffering from anchoring bias.", score: 0.3, feedback: "Accurate but likely to create defensiveness, and knowing about a bias does not remove it. Change the procedure instead." },
      ],
      explanation: md`Anchoring resists awareness. Procedures that create independent reference points (written scores before discussion, comparison with a reference cost) work better than warnings.`,
      concepts: ["pl03.anchoring"],
      difficulty: 2,
    },
    {
      id: "pl03-l01-q5",
      type: "mcq",
      prompt: "What does attribute substitution mean?",
      options: [
        "Replacing a biased evaluator with a neutral one",
        "Answering a hard question by unknowingly answering an easier, related one",
        "Substituting System 2 for System 1 when stakes are high",
        "Changing the frame of a decision from gains to losses",
      ],
      answer: 1,
      explanation: md`Kahneman and Frederick (2002) proposed substitution as the common mechanism of heuristics: "will he deliver?" is replaced by "did he present well?" without noticing the switch.`,
      concepts: ["pl03.heuristics-biases"],
      difficulty: 2,
    },
    {
      id: "pl03-l01-q6",
      type: "mcq",
      prompt: "Gigerenzer's main criticism of the heuristics and biases programme is that:",
      options: [
        "None of the biases replicate",
        "Heuristics are often ecologically rational: in the right environment simple rules perform well, and some biases shrink with natural frequencies",
        "Only experts use heuristics",
        "Heuristics are learned in school and can be unlearned",
      ],
      answer: 1,
      explanation: md`The debate is about interpretation: whether a shortcut is an error depends on the environment. Many core effects (anchoring, for example) replicate well.`,
      concepts: ["pl03.heuristics-biases"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl03-l01-f1", front: "System 1 vs System 2", back: "System 1: fast, automatic, effortless intuition. System 2: slow, effortful, deliberate, and lazy: it checks only when triggered.", concepts: ["pl03.system-1-2"] },
    { id: "pl03-l01-f2", front: "Who coined System 1 and System 2?", back: "Keith Stanovich and Richard West (2000). Kahneman popularised them in Thinking, Fast and Slow (2011).", concepts: ["pl03.system-1-2"] },
    { id: "pl03-l01-f3", front: "WYSIATI", back: "\"What you see is all there is\" (Kahneman): System 1 builds the most coherent story from what is in front of it and does not ask what is missing.", concepts: ["pl03.system-1-2"] },
    { id: "pl03-l01-f4", front: "Heuristic vs bias", back: "Heuristic: a shortcut that answers an easier question. Bias: the systematic, predictable error it produces in some conditions.", concepts: ["pl03.heuristics-biases"] },
    { id: "pl03-l01-f5", front: "The 1974 paper", back: "Tversky and Kahneman, \"Judgment under uncertainty: heuristics and biases\", Science: representativeness, availability, anchoring and adjustment.", concepts: ["pl03.heuristics-biases"] },
    { id: "pl03-l01-f6", front: "Anchoring: the wheel of fortune result", back: "Anchor 10 gave a median estimate of 25 %; anchor 65 gave 45 % (African countries in the UN).", concepts: ["pl03.anchoring"] },
    { id: "pl03-l01-f7", front: "Anchoring antidote in the discussion itself: what number do you put on the table?", back: "A counter-anchor: what comparable cases (a reference class) actually came to.", concepts: ["pl03.anchoring"] },
    { id: "pl03-l01-f11", front: "Anchoring antidote before discussion starts", back: "Everyone writes an independent estimate first, before hearing anyone else's number.", concepts: ["pl03.anchoring"] },
    { id: "pl03-l01-f12", front: "When is fast intuition reliable, and when not?", back: "Reliable where there is long experience with fast, clear feedback (chess, firefighting); unreliable where feedback is slow, rare or noisy (project durations, hiring, investment).", concepts: ["pl03.system-1-2"] },
    { id: "pl03-l01-f13", front: "Who were Tversky and Kahneman, and when did they start working together?", back: "Two Israeli psychologists at the Hebrew University of Jerusalem who began collaborating in 1969 and founded what became behavioural economics.", concepts: ["pl03.heuristics-biases"] },
    { id: "pl03-l01-f14", front: "Why does the first number in a ministry meeting matter so much?", back: "Anchoring: people start from it and adjust too little, so it sets the range of the whole discussion, especially when it comes from an interested party.", concepts: ["pl03.anchoring"] },
    { id: "pl03-l01-f8", front: "Availability heuristic", back: "Judging frequency by ease of recall: vivid, recent, emotional and heavily reported events are overestimated.", concepts: ["pl03.availability"] },
    { id: "pl03-l01-f9", front: "Bat and ball answer", back: "The ball costs USD 0.05 (the bat USD 1.05). The intuitive 0.10 is wrong.", concepts: ["pl03.system-1-2"] },
    { id: "pl03-l01-f10", front: "Say it well: availability", back: "\"That case is memorable, but is it typical? Do we have the numbers for how often it happens?\"", concepts: ["pl03.availability"] },
  ],
};

export default lesson;
