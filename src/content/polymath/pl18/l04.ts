import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl18-l04",
  title: "Artificial intelligence: a short history and how large language models work",
  summary:
    "Seventy years of AI in one sitting: Turing's question, the 1956 Dartmouth workshop, rule-based AI and the two AI winters, the turn to machine learning and the deep-learning breakthrough of 2012, the transformer of 2017 and ChatGPT in 2022. Then how a large language model actually produces text (tokens, next-token prediction, attention, pretraining and human feedback), and its limits: hallucination, cut-off knowledge, brittle reasoning and bias.",
  minutes: 35,
  takeaway:
    "A large language model is a next-token predictor trained on vast text; that makes it fluent and broadly useful, but fluency is not truth, so its output needs checking in proportion to the stakes.",
  apply:
    "This week, ask an AI assistant a factual question from your own field whose answer you can verify (a standard, a regulation number, a technical value). Check every claim against the source, and note which parts were right, which were invented and how confident it sounded.",
  objectives: [
    "You can tell the story of AI in sequence: Dartmouth, symbolic AI, the winters, machine learning, deep learning, transformers, ChatGPT, and why each shift happened.",
    "You can explain in plain words how a large language model generates text and how it is trained.",
    "You can name the main limits of language models, explain why hallucination happens, and choose verification in proportion to the stakes.",
    "You can distinguish rule-based AI from machine learning with an example and a non-example.",
  ],
  concepts: [
    { id: "pl18.symbolic-vs-learning", name: "Symbolic AI versus machine learning", description: "Symbolic AI encodes human-written rules and logic (expert systems); machine learning lets a model learn patterns from examples by adjusting parameters. Modern AI is overwhelmingly the second.", competency: "pl-tech", related: ["pl18.ai-winters", "pl18.llm"] },
    { id: "pl18.ai-winters", name: "AI winters", description: "Periods (roughly the mid-1970s and the late 1980s to early 1990s) when AI funding and interest collapsed after promises outran results: an Amara's-law pattern.", competency: "pl-tech", related: ["pl18.amara-law", "pl18.symbolic-vs-learning"] },
    { id: "pl18.llm", name: "Large language model (next-token prediction)", description: "A transformer neural network trained on huge amounts of text to predict the next token; it generates text by repeatedly predicting and sampling the next token. Fine-tuning with human feedback makes it follow instructions.", competency: "pl-tech", related: ["pl18.transformer", "pl18.hallucination"] },
    { id: "pl18.transformer", name: "The transformer and attention", description: "The 2017 neural-network design behind modern language models: attention lets every token weigh every other token in the context, and it trains efficiently in parallel on GPUs.", competency: "pl-tech", related: ["pl18.llm"] },
    { id: "pl18.hallucination", name: "Hallucination and the limits of language models", description: "Language models produce fluent, confident text that can be false (invented facts, citations, numbers), because they generate what is plausible, not what is verified. Other limits: knowledge cut-off, context limits, brittle reasoning and bias.", competency: "pl-tech", related: ["pl18.llm"] },
  ],
  scenarios: [
    {
      id: "pl18-s1",
      title: "The citizen chatbot",
      context: md`The minister's office wants an AI chatbot on the ministry's website, live in three months, to answer citizens' questions about electricity and water bills, tariffs and outages. You are asked to lead the project. A vendor has demonstrated a general-purpose language model that answered sample questions fluently.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`In the demo the chatbot correctly explained how to read a bill, but when asked about the tariff for a large household it quoted a figure nobody in the room could confirm. The vendor says "it will improve with use". What do you propose?`,
          choices: [
            { text: "Launch as demonstrated; add a disclaimer that answers may be wrong.", next: "n2a", score: 2, feedback: "A disclaimer does not stop citizens acting on an invented tariff, and the ministry owns the answer. Fluency is not accuracy." },
            { text: "Require the chatbot to answer only from the ministry's approved documents (retrieval), cite the source, and hand over to staff when it cannot find one.", next: "n2b", score: 9, feedback: "Grounding the model in approved sources and making it cite them attacks hallucination at the root, and the handover keeps humans responsible for the hard cases." },
            { text: "Cancel the project: AI is too unreliable for government.", score: 3, feedback: "Overcorrection. Many routine questions can be answered safely from approved documents; the job is to design for the limits, not to ignore the tool." },
          ],
        },
        n2a: {
          md: md`Two weeks after launch, a newspaper prints a screenshot: the chatbot told a citizen that a tariff subsidy existed that does not. What now?`,
          choices: [
            { text: "Take the chatbot offline, publish a correction, and relaunch only with source-grounded answers, testing and a human handover.", score: 7, feedback: "The right recovery, but the trust damage was avoidable by grounding from the start." },
            { text: "Ask the vendor to add the correct fact to the prompt and keep it running.", score: 2, feedback: "Patching one error leaves every other unverified answer in place. The design, not the single fact, was the problem." },
          ],
        },
        n2b: {
          md: md`The vendor agrees, but says grounding will add a month. The minister's office wants the original date. How do you handle it?`,
          choices: [
            { text: "Offer a phased launch: on the original date, a limited version covering the 30 most common questions from approved documents, with a test set of real questions checked by staff; full scope a month later.", score: 10, feedback: "Meets the date with a smaller, safer scope, and the test set gives evidence instead of a demo impression." },
            { text: "Accept the delay without explanation.", score: 5, feedback: "Safe, but you lose the chance to show progress and to set the expectation in terms the office can accept." },
            { text: "Drop grounding to keep the date.", score: 1, feedback: "Trading the main safeguard for a date is the decision most likely to end in a public correction." },
          ],
        },
      },
      concepts: ["pl18.hallucination", "pl18.llm"],
    },
  ],
  sections: [
    {
      layer: "theory",
      title: "Seventy years of AI and how a language model writes",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will use AI tools every week, approve projects that use them, and hear claims about them from vendors, ministers and investors. Knowing the history protects you from both hype and dismissal (AI has crashed twice before after over-promising). Knowing how a language model works tells you exactly when to trust it: why it writes a good first draft of a memo in Arabic and English, and why it can invent a regulation number with total confidence.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

A program that only ever does one thing, guess the next word, can draft a tender clarification, summarise a 60-page report and explain a grid code in plain Arabic. The same program can also cite a Ministerial Decision that does not exist. **How can one mechanism produce both?** The answer comes at the end of a seventy-year story.`,
        },
        {
          kind: "timeline",
          title: "A short history of AI",
          events: [
            { year: 1950, label: "Turing asks 'Can machines think?'", detail: "Proposes the imitation game, later called the Turing test." },
            { year: 1956, label: "Dartmouth workshop", detail: "The field is named 'artificial intelligence'." },
            { year: 1958, label: "The perceptron", detail: "The American psychologist Frank Rosenblatt builds a simple learning machine inspired by neurons." },
            { year: 1974, label: "First AI winter begins", detail: "Funding cut in the UK and US after promises fail; lasts to about 1980." },
            { year: 1987, label: "Second AI winter begins", detail: "The expert-systems market collapses; lasts to the early 1990s." },
            { year: 1997, label: "Deep Blue beats Kasparov", detail: "IBM's chess computer defeats the world champion, by search, not learning." },
            { year: 2012, label: "Deep learning breakthrough", detail: "AlexNet wins the ImageNet image-recognition contest by a wide margin." },
            { year: 2017, label: "The transformer", detail: "Google researchers publish 'Attention Is All You Need'." },
            { year: 2022, label: "ChatGPT released", detail: "30 November; AI reaches the general public." },
            { year: 2024, label: "Nobel Prizes for AI work", detail: "Physics: John Hopfield and Geoffrey Hinton for neural networks. Chemistry: Demis Hassabis and John Jumper of Google DeepMind for AlphaFold, which predicts protein shapes, shared with David Baker." },
          ],
          caption: "Anchor dates: 1956 (the field is named), 2012 (deep learning works), 2022 (ChatGPT).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened at Dartmouth in 1956?",
          md: md`In 1955 a young American mathematician, **John McCarthy**, with Marvin Minsky, Nathaniel Rochester of IBM and Claude Shannon (lesson 2), proposed a summer workshop at **Dartmouth College** in New Hampshire, USA. Their proposal coined the term **artificial intelligence** and claimed that "a significant advance" could be made on making machines use language and solve problems "if a carefully selected group of scientists work on it together for a summer". The 1956 workshop founded AI as a field. The early optimism was typical of the time: electronic computers were barely ten years old, the post-war United States was pouring money into science, and many researchers believed human-level intelligence was a few decades away.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: two ways to make a machine intelligent

| | **Symbolic AI (rules)** | **Machine learning (examples)** |
|---|---|---|
| **Idea** | Experts write rules and logic: "if the transformer oil temperature exceeds X and gas level Y, then flag fault Z." | Show the system many examples; it adjusts internal numbers (parameters) until its outputs match. |
| **Heyday** | 1956 to the 1980s (**expert systems** in the 1980s) | From the 1990s; dominant since 2012 |
| **Strengths** | Transparent, predictable, easy to audit | Handles messy perception and language that nobody can write rules for |
| **Weaknesses** | Brittle outside its rules; experts cannot articulate everything they know | Needs lots of data and computing; hard to explain; can learn the biases in its data |
| **Example from your world** | A protection relay's settings logic, or a rulebook for evaluating tender compliance | A model that forecasts tomorrow's load from years of weather and demand data |

The shift from rules to learning is the main plot of AI history. Writing rules for recognising a cat, or for writing a good paragraph, turned out to be hopeless; learning them from millions of examples worked once there was enough data and computing power.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the AI winters?",
          md: md`Twice, AI promised more than it could deliver and the money dried up. In the early 1970s, machine translation and general problem-solvers disappointed; a 1973 report for the British government by the mathematician **James Lighthill** judged that AI had failed its grand aims, and British and American funding was cut: the **first AI winter** (about 1974 to 1980). In the 1980s companies spent heavily on **expert systems**, rule-based programs for tasks such as configuring computers or diagnosing faults. They proved costly to maintain and brittle, the specialised hardware market collapsed around 1987, and a **second winter** followed into the early 1990s. Researchers then often avoided the term "AI". It is the clearest historical case of Amara's law (lesson 3).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What changed in 2012?",
          md: md`**Neural networks**, loosely inspired by brain cells and studied since the perceptron of 1958, had long been dismissed as impractical. A small group of researchers kept going, notably the British-Canadian computer scientist **Geoffrey Hinton** at the University of Toronto. By 2012 three things had arrived together: huge labelled datasets (**ImageNet**, over a million photos labelled by category), cheap parallel computing from **GPUs** (chips designed for video games), and better training methods. That year Hinton's students Alex Krizhevsky and Ilya Sutskever entered a network, later called **AlexNet**, in the ImageNet contest and cut the error rate far below every rival. Within a few years, **deep learning** (neural networks with many layers) dominated speech recognition, translation and vision. Hinton shared the 2024 Nobel Prize in Physics with the American physicist John Hopfield for this line of work.`,
        },
        {
          kind: "explain",
          prompt: "Why did learning from examples beat hand-written rules for tasks like recognising images or writing text?",
          answer: "Because people cannot write down the rules they use for perception and language; the knowledge is tacit and full of exceptions. A learning system extracts the patterns itself from millions of examples. It needed three things that only came together around 2012: huge datasets, cheap parallel computing (GPUs) and better training methods.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the transformer, and who made ChatGPT?",
          md: md`In 2017 eight researchers at **Google** published a paper titled "Attention Is All You Need", describing a new neural-network design, the **transformer**. It processed text far more efficiently on GPUs than earlier designs and became the basis of almost every large language model. **OpenAI**, an American AI company founded in 2015, built a series of transformer models called GPT (generative pre-trained transformer). On 30 November 2022 it released **ChatGPT**, a free chat interface to one of them. It became one of the fastest-growing consumer applications in history (by widely reported estimates), and other companies, including Google, Anthropic, Meta and Chinese firms, released their own models. The current wave of AI investment dates from that launch.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: how a large language model writes

| | |
|---|---|
| **Statement to memorise** | "A large language model predicts the next piece of text, one piece at a time, using patterns learned from enormous amounts of writing." |
| **Tokens** | Text is cut into **tokens**: whole words, parts of words or punctuation. In English a token is on average roughly three quarters of a word; Arabic often needs more tokens per word, depending on the model. |
| **Prediction** | For the text so far, the model outputs a **probability for every possible next token**. One is chosen (usually not always the most likely; a setting called **temperature** controls how adventurous), added to the text, and the process repeats. A whole memo is hundreds of these steps. |
| **Attention** | Inside the transformer, **attention** lets each token look at all the earlier tokens and weigh which matter for the next prediction (in "the contractor submitted the bond late, so it was rejected", attention links "it" to "bond"). The amount of text the model can consider at once is its **context window**. |
| **Pretraining** | The model starts with billions of random numbers (**parameters**). It reads a vast collection of text (web pages, books, code) and for each position predicts the next token; every miss nudges the parameters slightly (gradient descent). After trillions of such nudges it has absorbed grammar, facts, styles and patterns of reasoning. |
| **Fine-tuning** | A pretrained model just continues text. To make it answer questions, follow instructions and decline harmful requests, it is trained further on examples of good answers and on human ratings of its outputs (**reinforcement learning from human feedback**, RLHF, and related methods). |
| **Scaling** | Researchers found around 2020 that prediction error falls smoothly and predictably as you increase model size, data and computing: **scaling laws**. This is why companies build ever larger data centres. |
| **Say it well** | "A language model is a very sophisticated autocomplete: trained to predict the next word on most of the written internet, then taught by human feedback to be a helpful assistant." |`,
        },
        {
          kind: "flow",
          title: "From your question to its answer",
          steps: [
            { label: "Your text is split into tokens", detail: "Words and word pieces, each mapped to a list of numbers." },
            { label: "Attention layers process the context", detail: "Dozens of layers mix information between all the tokens." },
            { label: "Probabilities for the next token", detail: "Every token in the vocabulary gets a probability." },
            { label: "One token is sampled", detail: "Usually a likely one; temperature sets how much variety." },
            { label: "Appended and repeated", detail: "The new token joins the context; repeat until the answer ends." },
          ],
          caption: "Simplified. Many products also add retrieval (searching documents first) and tools (a calculator, code, web search).",
        },
        {
          kind: "explain",
          prompt: "Using how a language model works, explain why it can invent a regulation number with full confidence.",
          answer: "The model always produces the most plausible next tokens given its training, and a regulation reference has a very plausible shape (a number, a year, a title). If the true reference was rare or absent in its training data, it still generates something that fits the pattern. Nothing inside the basic mechanism checks the output against a source, and its fluent tone does not change with its accuracy, so confidence tells you nothing.",
        },
        { kind: "sources", refs: ["pl18-r9", "pl18-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Limits, numbers and telling the cases apart",
      blocks: [
        {
          kind: "md",
          md: md`### Idea 3: the limits of language models

| Limit | What it is | Why it happens | What to do |
|---|---|---|---|
| **Hallucination** | Fluent, confident, false statements: invented facts, quotes, citations, numbers | It generates what is plausible, not what is verified | Ask for sources; check every fact that matters; ground it in your documents |
| **Knowledge cut-off** | It does not know events after its training data ends | Training happens once, months before release | Give it current documents; use tools with search |
| **Context limits** | It can only consider a limited amount of text at once, and may attend poorly to the middle of long inputs | Fixed context window | Split long documents; ask about specific sections |
| **Brittle reasoning** | Can fail at multi-step arithmetic or logic, or change its answer when the wording changes | Pattern prediction, not guaranteed calculation (improving, especially with tools) | Make it show steps; use a calculator or code for numbers |
| **Bias** | Reflects patterns and gaps in its training data, which is mostly English and Western | Learns from what it reads | Check outputs about people, groups and regions; test in Arabic too |
| **Sycophancy** | Tends to agree with the user's framing | Human raters often preferred agreeable answers | Ask it to argue the other side; do not lead the question |

**Evidence strength:** these limits are **well documented** in research and practice. How far they are shrinking is **debated**: each generation hallucinates less on many benchmarks, but none is error-free.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Contested: do language models understand?",
          md: md`Researchers disagree. One camp argues that models only reproduce statistical patterns of text without understanding meaning (a 2021 paper by the linguist Emily Bender and colleagues called them "stochastic parrots"). Another points to evidence that models build internal representations of the world and can solve new problems not in their training data. There is no agreed definition of "understanding" to settle it. For practical work you do not need to decide: judge the output, not the inner life.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Why a model produces a confident wrong answer",
          given: md`You ask: "Kuwait's grid code requires PV plants to ride through voltage dips of what depth?" Suppose (illustratively) the model's next-token probabilities after "...dips down to" are: "0" 30 %, "15" 25 %, "20" 20 %, "10" 15 %, other 10 %, and the true answer is not in its training data.`,
          steps: [
            { md: md`**The model must output something.** There is no built-in "I do not know" unless training taught it to say so in this context.` },
            { md: md`**Sampling picks a plausible number.** With these probabilities it says "0 %" 30 % of the time and something else 70 % of the time. Ask twice and you may get two different answers.` },
            { md: md`**The tone is the same either way.** The surrounding words ("PV plants must remain connected for...") are highly probable and fluent, so the sentence reads as authoritative.` },
            { md: md`**The fix is not a better question but a source.** Paste the grid code section, or use a tool that retrieves it, and ask the model to quote the clause it relied on.` },
          ],
          result: md`Different answers to the same question are a warning sign. A model grounded in the actual document, required to quote it, turns a guess into a checkable claim.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: will the tender fit?",
          given: md`A tender package is 60,000 English words. Assume about 0.75 words per token. The model's context window is 128,000 tokens (illustrative), and you want to leave 20,000 tokens for your instructions and its answer.`,
          steps: [
            { md: md`Tokens needed for the tender $= 60{,}000/0.75$.` },
            { md: md`$= 80{,}000$ tokens.`, hidden: true, check: { prompt: "Tokens in the tender package", answer: 80000, tolerance: { rel: 0.01 }, unit: "tokens" } },
            { md: md`Room left: $128{,}000 - 20{,}000 = 108{,}000$ tokens. Spare after the tender: $108{,}000 - 80{,}000$.` },
            { md: md`$= 28{,}000$ tokens spare: it fits, but an Arabic version of the same length might need noticeably more tokens.`, hidden: true, check: { prompt: "Spare tokens after loading the tender", answer: 28000, tolerance: { rel: 0.01 }, unit: "tokens" } },
          ],
          result: md`It fits with room to spare in English. Even when it fits, ask about specific sections and check quotes, because long inputs are not attended to evenly.`,
        },
        {
          kind: "question",
          question: {
            id: "pl18-l04-p1",
            type: "mcq",
            prompt: "An AI assistant tells you that a battery standard 'was updated in March 2026', but you know the model's training data ends in 2025. Which limit is this most likely to be?",
            options: ["Hallucination", "Knowledge cut-off", "Sycophancy", "Context limits"],
            answer: 0,
            explanation: md`A model cannot know events after its cut-off, so a specific claim about a later event was generated, not learned: a hallucination. A knowledge cut-off on its own would show up as not knowing or as outdated information, not as an invented specific update.`,
            concepts: ["pl18.hallucination"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using AI well at work",
      blocks: [
        {
          kind: "md",
          md: md`### Match checking to the stakes

| Stakes | Example | How much to check |
|---|---|---|
| **Low** | Brainstorming titles, rewording an email, a first outline | Read it; use your judgement |
| **Medium** | Summary of a report for your own use, a translation draft | Spot-check key facts and numbers against the source |
| **High** | Anything sent to a director, a contract clause, a technical value, a legal or regulatory reference | Verify every fact, number and reference in the original; a human signs off |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"It looks it up."** A plain model does not search; it generates from what it learned. Only products with retrieval or web tools look things up, and even then can misreport what they found.
- **"It was confident, so it is probably right."** Tone is independent of accuracy.
- **"AI is new."** The field is from 1956; what is new since 2012 is deep learning that works, and since 2022 its public availability.
- **"It is just autocomplete, so it is useless."** The mechanism is simple; what it learned is not. Judge by tested performance on your task.
- **"It understands Arabic as well as English."** Quality in Arabic and in Gulf dialects varies by model and is usually lower than in English: test it.`,
        },
        { kind: "scenario", scenario: "pl18-s1" },
        {
          kind: "question",
          question: {
            id: "pl18-l04-p2",
            type: "short",
            prompt: md`A colleague forwards you a paragraph for a ministerial memo: "According to ChatGPT, international best practice requires 15 % spinning reserve for any grid with over 10 % solar." Write a short reply (80 to 120 words) that explains, kindly, why this cannot go into the memo as is, using how language models work, and what to do instead.`,
            rubric: [
              "Kind, collegial tone; does not mock the colleague or the tool.",
              "Explains that the model generates plausible text rather than retrieving verified facts, so a specific figure may be invented (hallucination).",
              "Notes that confident tone does not indicate accuracy and the claim has no source.",
              "Proposes a concrete fix: find the primary source (a grid code, IEA or IRENA study, the operator's own study) or ask the model for sources and verify them.",
              "Notes the stakes: a ministerial memo requires verified facts and a human sign-off.",
            ],
            modelAnswer: md`"Thanks, it is a useful lead, but we cannot quote it yet. Tools like ChatGPT write the most plausible-sounding answer from patterns in their training, they do not look up a verified source, so a precise figure like 15 % can be invented while sounding authoritative. Reserve requirements also differ from grid to grid. For a ministerial memo we need the original: a grid code, a study by the system operator, or an IEA or IRENA report that states the number and its conditions. If you like, ask the AI which documents discuss reserve requirements with high solar shares, then we read those and cite them directly."`,
            explanation: md`The answer turns a tool limit into a research step: use the model to find leads, never as the source.`,
            concepts: ["pl18.hallucination", "pl18.llm"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to an older relative, without jargon, how ChatGPT writes an answer and why it sometimes makes things up.",
          keyPoints: [
            "It was trained by reading an enormous amount of text and learning to guess the next word.",
            "When you ask something, it writes the answer one word (or word piece) at a time, each time choosing a likely next piece.",
            "It was then trained with human feedback to behave like a helpful assistant.",
            "It does not look facts up unless it has a search tool; it produces what sounds right.",
            "So when it does not know, it can produce a convincing but false answer in the same confident tone, which is why important facts must be checked.",
          ],
        },
        { kind: "xref", to: "m14-l01", note: "How LLMs work for a project manager: the Track 0 lesson with the practical prompting and verification workflow." },
        { kind: "widget", widget: "concept-map", props: { module: "pl18" }, caption: "How the ideas of this module connect." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl18-l04-q1",
      type: "order",
      prompt: "Put these events in the history of AI in order.",
      items: [
        "The Dartmouth workshop names the field",
        "The first AI winter",
        "The expert-systems boom and second winter",
        "AlexNet's deep-learning breakthrough",
        "The transformer paper",
        "ChatGPT's public release",
      ],
      explanation: md`1956, about 1974 to 1980, the 1980s into the early 1990s, 2012, 2017, 2022.`,
      concepts: ["pl18.ai-winters", "pl18.transformer"],
      difficulty: 1,
    },
    {
      id: "pl18-l04-q2",
      type: "mcq",
      prompt: "What does a large language model do at each step of generating text?",
      options: [
        "Searches the internet for the best sentence",
        "Computes probabilities for the next token and picks one",
        "Looks up the answer in a database of facts",
        "Applies grammar rules written by linguists",
      ],
      answer: 1,
      explanation: md`It predicts a probability for every possible next token, samples one, appends it and repeats. Search and databases are optional tools some products add.`,
      concepts: ["pl18.llm"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl18-l04-q3",
      type: "mcq",
      prompt: "Why did deep learning take off around 2012 rather than in the 1980s?",
      options: [
        "Neural networks were invented in 2012.",
        "Large labelled datasets, cheap parallel computing on GPUs and better training methods came together.",
        "Governments banned rule-based AI.",
        "Moore's law started in 2012.",
      ],
      answer: 1,
      explanation: md`Neural networks date to the 1950s. What changed was data (ImageNet), compute (GPUs) and methods.`,
      concepts: ["pl18.symbolic-vs-learning"],
      difficulty: 2,
    },
    {
      id: "pl18-l04-q4",
      type: "mcq",
      prompt: "A system flags transformer faults using rules engineers wrote from experience ('if gas A above X and temperature above Y, then fault Z'). What kind of AI is this?",
      options: ["Machine learning", "A large language model", "Symbolic, rule-based AI (an expert system)", "Deep learning"],
      answer: 2,
      explanation: md`Human-written rules are the symbolic approach, the style of 1980s expert systems. Transparent and auditable, but brittle beyond its rules.`,
      concepts: ["pl18.symbolic-vs-learning"],
      difficulty: 1,
    },
    {
      id: "pl18-l04-q5",
      type: "multi",
      prompt: "Which are good ways to reduce the risk of hallucinated facts in a high-stakes document? (Select all that apply.)",
      options: [
        "Give the model the source documents and ask it to quote the clauses it relies on",
        "Ask the same question more forcefully",
        "Verify every number and reference against the original source",
        "Trust answers that sound confident",
        "Have a human expert sign off the final text",
      ],
      answer: [0, 2, 4],
      explanation: md`Grounding, verification and human sign-off address the cause. Rephrasing forcefully and trusting confidence do not.`,
      concepts: ["pl18.hallucination"],
      difficulty: 1,
    },
    {
      id: "pl18-l04-q6",
      type: "mcq",
      prompt: "What did the 2017 transformer design contribute?",
      options: [
        "The first neural network",
        "Attention that lets each token weigh all others, trained efficiently in parallel: the basis of modern language models",
        "A rule-based grammar engine",
        "The Turing test",
      ],
      answer: 1,
      explanation: md`"Attention Is All You Need" (Google, 2017) introduced the transformer, the architecture behind GPT and its rivals.`,
      concepts: ["pl18.transformer"],
      difficulty: 1,
    },
    {
      id: "pl18-l04-q7",
      type: "decision",
      prompt: md`Your venture's investor deck needs the size of the Gulf solar O&M market. An AI assistant gives a precise figure with no source. What do you do?`,
      options: [
        { text: "Use it; investors expect a number.", score: 0, feedback: "An unsourced precise figure in a deck is exactly the kind of claim an investor will check, and a hallucinated one destroys credibility." },
        { text: "Ask the assistant for the sources, read them, and use a figure you can cite, or build a bottom-up estimate and label it as yours.", score: 1, feedback: "Uses the tool for leads and keeps you responsible for the number." },
        { text: "Leave market size out entirely.", score: 0.3, feedback: "Safe but weak: investors want it. A sourced or transparently estimated figure is better." },
      ],
      explanation: md`High stakes, so verify: the model is a lead generator, not a source.`,
      concepts: ["pl18.hallucination"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl18-l04-f1", front: "When and where was the term 'artificial intelligence' coined?", back: "In the 1955 proposal for the 1956 Dartmouth workshop (John McCarthy and colleagues).", concepts: ["pl18.symbolic-vs-learning"] },
    { id: "pl18-l04-f2", front: "Why did the AI winters happen?", back: "Promises outran results, so funding and interest collapsed (mid-1970s; late 1980s): Amara's law in action.", concepts: ["pl18.ai-winters"] },
    { id: "pl18-l04-f3", front: "Symbolic AI versus machine learning: the core difference", back: "Symbolic AI uses rules written by people; machine learning learns patterns from examples.", concepts: ["pl18.symbolic-vs-learning"] },
    { id: "pl18-l04-f4", front: "What made deep learning work around 2012?", back: "Big labelled data (ImageNet), cheap parallel computing (GPUs) and better training methods.", concepts: ["pl18.symbolic-vs-learning"] },
    { id: "pl18-l04-f5", front: "What does a large language model do, in one sentence?", back: "Predicts the next token from the text so far, again and again, using patterns learned from vast text.", concepts: ["pl18.llm"] },
    { id: "pl18-l04-f6", front: "What is a token?", back: "A piece of text (word, word part or punctuation) that a language model reads and predicts; roughly 0.75 English words on average.", concepts: ["pl18.llm"] },
    { id: "pl18-l04-f7", front: "What does attention do in a transformer?", back: "Lets each token weigh every other token in the context when predicting the next one.", concepts: ["pl18.transformer"] },
    { id: "pl18-l04-f8", front: "What turns a pretrained model into a helpful assistant?", back: "Fine-tuning on good examples and human ratings (reinforcement learning from human feedback).", concepts: ["pl18.llm"] },
    { id: "pl18-l04-f9", front: "Why do language models hallucinate?", back: "They generate the most plausible text, not verified text, and their tone does not change with accuracy.", concepts: ["pl18.hallucination"] },
    { id: "pl18-l04-f10", front: "Best single defence against hallucination in high-stakes work", back: "Ground the model in the source documents and verify every fact against the original.", concepts: ["pl18.hallucination"] },
    { id: "pl18-l04-f11", front: "At the ministry, which AI output must always be verified line by line?", back: "Anything going to a director or into a contract: numbers, technical values and regulatory references.", concepts: ["pl18.hallucination"] },
  ],
};

export default lesson;
