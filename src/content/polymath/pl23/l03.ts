import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl23-l03",
  title: "Nutrition: what is known, what is contested, and how to read a diet claim",
  summary:
    "Why nutrition science is so hard, the short list of things that are well established, the debates that are genuinely open (saturated fat, low-carb versus low-fat, fasting windows, ultra-processed food), and a method for reading any diet headline: study type, absolute risk, outcome, funding.",
  minutes: 30,
  takeaway:
    "A few nutrition facts are solid (energy balance, mostly whole foods, few sugary drinks and processed meats); most headlines are weak associations, so always ask for the study type and the absolute risk.",
  apply:
    "The next time a diet or food claim arrives in a family or friends' WhatsApp group, find the original study and answer three questions: Was it a randomised trial or an association? What is the absolute risk change? Who funded it? Write a two-line reply, kind and accurate, and send it only if it helps.",
  objectives: [
    "You can explain why most nutrition evidence is observational and what that means for confidence.",
    "You can name what is well established and what is genuinely contested in nutrition.",
    "You can convert a relative risk into an absolute risk and a number needed to harm.",
    "You can apply a short checklist to any diet claim and explain your verdict kindly.",
  ],
  concepts: [
    { id: "pl23.nutrition-epidemiology", name: "Limits of nutritional epidemiology", description: "Most diet evidence comes from observational studies using food questionnaires; small effects, confounding, measurement error and many comparisons make single findings unreliable (Schoenfeld and Ioannidis, 2013).", competency: "pl-science", related: ["pl08.confounder", "pl08.replication-crisis", "pl23.diet-claim-check"] },
    { id: "pl23.relative-absolute-risk", name: "Relative versus absolute risk", description: "A relative risk (\"18 % higher\") says nothing about size until you know the baseline; the absolute change and the number needed to harm or treat tell you what it means for a person.", competency: "pl-science", related: ["pl02.base-rate", "pl23.diet-claim-check"] },
    { id: "pl23.nutrition-consensus", name: "The solid core of nutrition", description: "Energy balance governs weight; diets rich in vegetables, fruit, legumes, whole grains and nuts are linked to better health; sugary drinks, industrial trans fats and processed meat are linked to harm.", competency: "pl-science", related: ["pl23.ultra-processed"] },
    { id: "pl23.ultra-processed", name: "Ultra-processed food", description: "Industrial formulations (NOVA group 4, Carlos Monteiro); in a small 2019 inpatient trial (Kevin Hall) people ate about 500 kcal a day more on an ultra-processed diet. Why, and whether all such foods are equal, is debated.", competency: "pl-science", related: ["pl23.nutrition-consensus"] },
    { id: "pl23.diet-claim-check", name: "Reading a diet claim", description: "Ask: what kind of study (trial, cohort, animal, cell), in whom, what outcome (hard events or markers), how big in absolute terms, compared with what, who funded it, and does it fit the rest of the evidence.", competency: "pl-science", related: ["pl23.relative-absolute-risk", "pl23.nutrition-epidemiology"] },
  ],
  scenarios: [
    {
      id: "pl23-s1",
      title: "The family WhatsApp group and the 'deadly' food",
      context: md`Your aunt forwards a message to the family group: "NEW STUDY: eating processed meat raises cancer risk by 18 %! WHO says it is as dangerous as smoking. Throw away the sausages!" Your cousin replies: "These studies change every week, so I ignore all of them." Several relatives are waiting to see what you, the one who reads about science, will say.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`What do you do first?`,
          choices: [
            { text: "Reply immediately: 'This is fake news.'", next: "n2", score: 1, feedback: "Too fast and partly wrong: the 18 % figure and the WHO classification are real; what is misleading is the comparison with smoking." },
            { text: "Check the claim: find the 2015 IARC classification and what the 18 % refers to.", next: "n3", score: 10, feedback: "Right: check the source before replying. A few minutes of checking beats a confident wrong answer." },
            { text: "Stay silent to avoid conflict.", next: "n4", score: 4, feedback: "Sometimes wise, but here two opposite errors (panic and total dismissal) are spreading, and a kind, short correction could help." },
          ],
        },
        n2: {
          md: md`Your aunt replies with a link to the WHO's own page on the classification. The family now thinks you were careless. What now?`,
          choices: [
            { text: "Apologise briefly, then explain what the classification means and what it does not.", next: "n3", score: 7, feedback: "Recovering honestly builds trust: admit the part you got wrong, then add the useful distinction." },
            { text: "Insist the WHO is not trustworthy.", score: 0, feedback: "Doubling down on an error damages your credibility on everything else." },
          ],
        },
        n3: {
          md: md`You find that IARC placed processed meat in **Group 1** (sufficient evidence that it can cause colorectal cancer), the same group as tobacco, and estimated about **18 % higher risk per 50 g a day**. Lifetime colorectal cancer risk is roughly 5 % in many countries. How do you put this?`,
          choices: [
            { text: "\"The risk is real but small in absolute terms: about 5 % lifetime becomes roughly 6 % if you eat 50 g every day. Group 1 means the evidence is strong, not that it is as dangerous as smoking. Eating less processed meat is sensible; panic is not.\"", score: 10, feedback: "Accurate, proportionate and actionable. It also answers the cousin: not every finding is noise, and this one is solid but modest." },
            { text: "\"18 % is huge, everyone should stop eating meat immediately.\"", score: 2, feedback: "Confuses relative with absolute risk, and red meat (Group 2A) is a separate, weaker classification." },
            { text: "\"Group 1 means it is exactly as dangerous as smoking.\"", score: 0, feedback: "Wrong: IARC groups rank how strong the evidence is, not how big the risk is. Smoking raises lung cancer risk many times over." },
          ],
        },
        n4: {
          md: md`A week later your mother asks you privately whether she should stop buying sausages for the children. What do you say?`,
          choices: [
            { text: "Explain the absolute risk and suggest having processed meat occasionally rather than daily.", score: 8, feedback: "Good, proportionate advice, given where it is wanted." },
            { text: "Say all the studies are nonsense.", score: 0, feedback: "This particular classification rests on strong evidence; dismissing it is as wrong as panicking." },
          ],
        },
      },
      concepts: ["pl23.relative-absolute-risk", "pl23.diet-claim-check"],
    },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why nutrition is hard, and what is solid anyway",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Food is where health advice is loudest and least reliable. In Kuwait and the Gulf, rates of obesity and type 2 diabetes are among the highest in the world, so the stakes for you and your family are real; at the same time your phone brings a new miracle diet or a new poison every week. You need two skills: knowing the short list of things that are well established, and reading any new claim in two minutes.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

Eggs were bad for your heart, then fine. Fat was the enemy, then sugar. Coffee causes cancer, then prevents it. Is nutrition science broken, or are we reading it wrong? Mostly the second, but the field has real problems too.

### Idea 1: why nutrition evidence is weak by default

| | |
|---|---|
| **Statement** | "Most of what we know about diet and disease comes from **observational** studies, where effects are small and many things are tangled together, so single findings are unreliable." |
| **Mechanism** | Long trials of diets with hard outcomes (heart attacks, deaths) are very expensive and people do not stick to assigned diets for years. So researchers use **food frequency questionnaires** (people recall what they ate) and follow them for years. Errors in recall, **confounding** (people who eat salad also exercise and smoke less) and the testing of hundreds of foods against dozens of diseases produce many false or inflated findings. |
| **Vivid evidence** | In 2013, **Jonathan Schoenfeld and John Ioannidis** took 50 common ingredients from a cookbook and searched the literature: **40 of them** had studies claiming they raised or lowered cancer risk. Most effects were weak and shrank in larger meta-analyses. |
| **Limits** | Observational nutrition is not worthless. When many cohorts agree, the effect is large, there is a dose-response and a plausible mechanism, and trials of markers (blood pressure, LDL cholesterol) agree, confidence rises (the Bradford Hill reasoning). |
| **Say it well** | "Most diet headlines are associations from questionnaires. I believe them when many studies, trials on blood markers and a mechanism all point the same way." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ancel Keys, and why does the sugar story matter?",
          md: md`In the 1950s, as heart attacks rose in America and Europe, the American physiologist **Ancel Keys** of the University of Minnesota argued that dietary fat, especially **saturated fat** raising blood cholesterol, was a main cause. From **1958** his **Seven Countries Study** compared men in the United States, Finland, the Netherlands, Italy, Greece, Yugoslavia and Japan, and his view shaped dietary guidelines for decades. Critics have since argued that the field neglected sugar. In **2016**, researchers (Kearns, Schmidt and Glantz) published internal documents showing that a US sugar industry group had funded a **1967** review by Harvard scientists in the *New England Journal of Medicine* that played down sugar's role. The lesson is not that fat is good or that Keys was simply wrong (much of his cholesterol work holds up), but that **funding and personalities shape what a field studies**.`,
        },
        {
          kind: "explain",
          prompt: "Why do questionnaire-based diet studies produce so many findings that later disappear?",
          answer: "People misremember what they ate, so exposure is measured with error. Those who eat a given food differ in many other ways (exercise, smoking, income), which confounds the comparison. And with hundreds of foods tested against many diseases, some associations appear by chance, and the striking ones are more likely to be published. Real effects of single foods are usually small, so noise can easily create or hide them.",
        },
        {
          kind: "md",
          md: md`### Idea 2: the solid core

| Finding | Strength | Note |
|---|---|---|
| **Energy balance governs body weight** | Solid | Weight changes when intake and expenditure differ over time; the body adapts, so it is not simple arithmetic. |
| **Diets rich in vegetables, fruit, legumes, whole grains and nuts are linked to better health** | Solid (consistent associations plus trials on markers) | Patterns matter more than single "superfoods". |
| **Sugar-sweetened drinks are linked to weight gain and type 2 diabetes** | Solid | Liquid calories do not fill you up the way food does. |
| **Industrial trans fats harm the heart** | Solid | WHO has called for their elimination from the food supply. |
| **Processed meat raises colorectal cancer risk** | Solid but **modest** | IARC Group 1 (2015): about 18 % higher relative risk per 50 g a day. |
| **Most supplements do little for well-nourished people** | Solid for many | For example, the large VITAL trial (2019) found vitamin D did not reduce cancer or cardiovascular events in healthy adults. Deficiencies are a different matter. |
| **Protein needs** | Solid | About 0.8 g per kg body weight a day for most adults; up to about 1.6 g/kg helps muscle gain with strength training (Morton and colleagues, 2018), with little benefit beyond. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is IARC, and what does 'Group 1' mean?",
          md: md`The **International Agency for Research on Cancer** (IARC), based in Lyon, France, is the World Health Organization's cancer research agency, founded in 1965. Its **Monographs** programme gathers expert panels to judge whether something **can** cause cancer: Group 1 (sufficient evidence), 2A (probably), 2B (possibly), 3 (not classifiable). In **October 2015**, 22 experts placed **processed meat** in Group 1 and **red meat** in 2A. The crucial point, missed in many headlines: the groups rank **how certain** the evidence is, **not how large** the risk is. Tobacco and processed meat are both in Group 1, but smoking multiplies lung cancer risk many times, while daily processed meat raises bowel cancer risk modestly.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: relative versus absolute risk

Headlines report **relative** risk ("18 % higher"). To know what it means for a person you need the **baseline** risk and the **absolute** change:`,
        },
        { kind: "equation", formula: "pl23-absolute-risk" },
        { kind: "equation", formula: "pl23-nnh" },
        {
          kind: "md",
          md: md`A large relative risk on a tiny baseline is a tiny absolute risk; a small relative risk on a common disease can matter for a whole population. Both views are true; a good communicator gives both.`,
        },
        {
          kind: "question",
          question: {
            id: "pl23-l03-p1",
            type: "numeric",
            prompt: md`A food is reported to raise the risk of a disease by 50 % (RR = 1.5). The baseline lifetime risk is 2 %. What is the absolute risk increase in percentage points?`,
            answer: 1,
            tolerance: { abs: 0.01 },
            unit: "percentage points",
            explanation: md`$\text{ARI} = 2 \times (1.5 - 1) = 1$ percentage point: from 2 % to 3 %. The "50 %" headline is a one-point change.`,
            concepts: ["pl23.relative-absolute-risk"],
            difficulty: 1,
          },
        },
        {
          kind: "md",
          md: md`### Idea 4: what is genuinely contested

| Debate | Where it stands |
|---|---|
| **Saturated fat and heart disease** | Mainstream guidelines still advise limiting it. A 2020 Cochrane review (Hooper and colleagues) found that cutting saturated fat reduced combined cardiovascular events by about 17 % in trials, with little or no effect on total deaths; some meta-analyses of observational data found weak associations. What replaces the fat (unsaturated fats versus refined carbohydrates) matters. |
| **Low-carb versus low-fat** | In the DIETFITS trial (Gardner and colleagues, 2018, 609 adults, one year), healthy low-fat and healthy low-carb diets produced similar weight loss (about 5 to 6 kg). The best diet is largely the one a person can sustain. |
| **Time-restricted eating (for example 16:8)** | Trials such as TREAT (2020) and a 2022 trial in China published in the *New England Journal of Medicine* found little or no extra weight loss compared with the same calories eaten over a longer window. |
| **Ultra-processed food** | See below: a strong signal, open questions about mechanism and definition. |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who coined 'ultra-processed', and what did the 2019 trial do?",
          md: md`**Carlos Monteiro**, a Brazilian nutrition researcher at the **University of São Paulo**, proposed the **NOVA** classification around **2009**, grouping foods by processing: unprocessed or minimally processed; culinary ingredients; processed foods; and **ultra-processed** industrial formulations (soft drinks, packaged snacks, reconstituted meats, many ready meals). Brazil's 2014 national dietary guidelines used it. In **2019**, **Kevin Hall** at the US National Institutes of Health ran a rare tightly controlled trial: **20 adults** lived in a clinic for four weeks: two weeks on an ultra-processed diet and two weeks on an unprocessed diet, in random order, eating as much as they liked. On the ultra-processed diet they ate about **500 kcal a day more** and gained about 0.9 kg; on the other they lost about the same. It was small and short, but it was a randomised experiment, not an association.`,
        },
        {
          kind: "explain",
          prompt: "IARC put processed meat in the same group as tobacco. Explain why this does not mean a sausage is as dangerous as a cigarette.",
          answer: "IARC groups describe how strong the evidence is that something can cause cancer, not how much risk it adds. The evidence that processed meat raises colorectal cancer risk is strong, so it is Group 1, but the effect is modest: about 18 % relative increase for 50 g a day, roughly one extra percentage point of lifetime risk. Smoking multiplies lung cancer risk many times. Same certainty, very different size.",
        },
        { kind: "sources", refs: ["pl23-r6", "pl23-r7", "pl23-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Turning headlines into numbers and sorting the evidence",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "What does '18 % higher risk' mean for one person?",
          given: md`IARC: eating 50 g of processed meat a day (about two slices of ham or one sausage) raises colorectal cancer risk by about 18 % (RR = 1.18). Take an illustrative lifetime baseline risk of 5 %.`,
          steps: [
            { md: md`**Absolute risk increase:** $\text{ARI} = 5 \times (1.18 - 1) = 0.9$ percentage points.` },
            { md: md`**New risk:** $5 + 0.9 = 5.9$ %, about 6 in 100 instead of 5 in 100.` },
            { md: md`**Number needed to harm:** $\text{NNH} = 1/0.009 \approx 111$. About 111 people would have to eat 50 g every day for life for one extra case.` },
            { md: md`**Population view:** across millions of people, one extra case per 111 daily eaters is many cases, which is why public health agencies care.` },
          ],
          result: md`From about 5 % to about 6 %: real, modest, and a reason to make processed meat occasional rather than daily. Not a reason for panic, and not a reason to dismiss it.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a protective claim",
          given: md`A cohort study reports that people who eat nuts most days have a 20 % lower risk (RR = 0.80) of a heart event over 10 years. Take a 10-year baseline risk of 6 %.`,
          steps: [
            { md: md`For a reduction, absolute risk reduction $= p_0(1 - \text{RR}) = 6 \times 0.20$.` },
            { md: md`$\text{ARR} = 1.2$ percentage points.`, hidden: true, check: { prompt: "Absolute risk reduction (percentage points)", answer: 1.2, unit: "points", tolerance: { abs: 0.01 } } },
            { md: md`Number needed to treat: $\text{NNT} = 1/0.012$.` },
            { md: md`$\text{NNT} \approx 83$ people eating nuts for 10 years to prevent one event, **if** the association is causal.`, hidden: true, check: { prompt: "Number needed to treat", answer: 83, unit: "people", tolerance: { abs: 1 } } },
          ],
          result: md`The big caveat: this is a cohort study. Nut eaters may differ in many ways (healthy-user bias), so the causal effect is probably smaller. Trials on blood cholesterol support some real benefit.`,
        },
        {
          kind: "md",
          md: md`### The hierarchy of diet evidence (simplified)

| Level | Example | What it can tell you |
|---|---|---|
| **Meta-analysis of randomised trials** | Cochrane review of saturated fat reduction | Strongest, if the trials are good |
| **Randomised trial, hard outcome** | A diet trial that counts heart attacks over years | Causal, but rare and expensive |
| **Randomised trial, marker or short-term** | Hall 2019 (calories eaten); trials on LDL cholesterol | Causal for the marker; the link to disease must be inferred |
| **Large cohort study** | Questionnaire, 20-year follow-up | Association; confounding likely |
| **Animal or cell study** | Mice fed huge doses | Mechanism ideas only |
| **Anecdote or testimonial** | "I lost 10 kg on this diet" | Nothing general |`,
        },
        {
          kind: "question",
          question: {
            id: "pl23-l03-p2",
            type: "mcq",
            prompt: "A headline says: 'Compound in dates kills cancer cells.' The study exposed cancer cells in a dish to a purified extract. What is the best verdict?",
            options: [
              "Strong evidence: eat more dates to prevent cancer.",
              "A mechanism idea at most: cell studies use doses and conditions unlike eating food, and many substances kill cells in a dish.",
              "Proof that dates are harmful.",
              "Moderate evidence, equal to a cohort study.",
            ],
            answer: 1,
            explanation: md`Cell studies sit at the bottom of the hierarchy for claims about eating food. They can suggest mechanisms, nothing more.`,
            concepts: ["pl23.diet-claim-check"],
            difficulty: 1,
          },
        },
        { kind: "scenario", scenario: "pl23-s1" },
      ],
    },
    {
      layer: "field",
      title: "Using it: a two-minute check, at home and at work",
      blocks: [
        {
          kind: "checklist",
          title: "Two-minute diet claim check",
          items: [
            "**What kind of study?** Trial, cohort, animal or cell? In whom?",
            "**What outcome?** Hard events (heart attacks, deaths) or markers (cholesterol, weight in two weeks)?",
            "**How big, in absolute terms?** Find the baseline and compute the absolute change.",
            "**Compared with what?** Low-fat compared with what replaces the fat?",
            "**Who paid, and who is selling?** Industry funding or a product attached is a reason for extra care, not automatic rejection.",
            "**Does it fit the rest of the evidence?** One surprising study rarely overturns many consistent ones.",
          ],
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people talk about food",
          md: md`- **Single-food thinking.** Superfoods and poison foods make headlines; diet patterns drive health.
- **Relative risk without a baseline.** "Doubles the risk" of a 1-in-10,000 event is still about 2 in 10,000.
- **Dismissing everything.** "They change their minds every week" ignores the stable core (sugary drinks, trans fats, vegetables, energy balance).
- **Treating a religious practice as a diet.** Ramadan fasting is an act of worship, not a weight-loss method; studies of its effects on weight and health are mixed and depend heavily on what is eaten at iftar and suhoor. Speak about it with respect.
- **Overstating Gulf statistics.** Obesity and diabetes rates in Kuwait are high by world standards, but check the latest WHO or national figures before quoting a number.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Figures to check before quoting",
          md: md`- Lifetime colorectal cancer risk of "about 5 %" is a rough figure for several Western countries; Kuwait's figure may differ. It is used here only to show the arithmetic.
- Kuwait's adult obesity rate is often reported by WHO-based sources as roughly a third or more of adults; the exact value depends on the year and method.
- The Hooper 2020 Cochrane figure (about 17 % fewer combined cardiovascular events) is as usually reported; check the review for the exact outcome definitions.`,
        },
        {
          kind: "explain",
          prompt: "Why should industry funding make you more careful about a study without automatically making you reject it?",
          answer: "Funding creates incentives that can shape which questions are asked, how results are framed and which results get published, as the 1967 sugar-funded review showed. But funding does not change whether the data are true: well-designed, preregistered industry-funded trials can be reliable. So funding is a reason to check the design, the outcomes and whether independent studies agree, not a reason to dismiss the result unread.",
        },
        {
          kind: "question",
          question: {
            id: "pl23-l03-p3",
            type: "short",
            prompt: md`A friend starting a health-food venture in Kuwait wants a slogan: "Our ultra-clean snacks cut your cancer risk by 40 %", based on a cohort study about whole-food diets. Write a short reply (100 to 160 words) explaining the problems and suggesting an honest, still attractive claim.`,
            rubric: [
              "Identifies that a cohort study shows association, not that the product causes lower risk.",
              "Notes that the study is about a diet pattern, not this specific product.",
              "Mentions relative versus absolute risk (a 40 % relative change is not a 40-point change).",
              "Flags the legal and trust risk of health claims (consumer protection, regulators) without inventing specific Kuwaiti rules.",
              "Proposes an honest alternative claim (for example ingredients, no added sugar, whole foods).",
              "Supportive tone towards a friend's venture; 100 to 160 words.",
            ],
            modelAnswer: md`"Love the product, but I would drop that slogan. The study followed people eating whole-food diets and found an association; it did not test your snacks, so it cannot show they cut anyone's risk. Those people probably also exercised more and smoked less. And '40 %' is a relative figure: if the baseline risk is a few per cent, the absolute difference is much smaller, and customers who check will feel misled. Health claims are also the kind of thing regulators and competitors challenge, so it is a legal risk as well as a trust risk. You can make an honest claim that still sells: 'Made from whole dates and nuts, no added sugar, five ingredients you can read.' That is specific, true and on the right side of the evidence."`,
            explanation: md`A good answer separates association from causation, pattern from product and relative from absolute, and still helps the venture with a truthful message.`,
            concepts: ["pl23.diet-claim-check", "pl23.relative-absolute-risk", "pl23.nutrition-epidemiology"],
            difficulty: 3,
          },
        },
        { kind: "xref", to: "pl08.replication-crisis", note: "The replication crisis, from the module on evidence: why surprising single findings often shrink or vanish." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl23-l03-q1",
      type: "mcq",
      prompt: "Why is most nutrition evidence weaker than, say, evidence on a new drug?",
      options: [
        "Nutrition scientists are less careful.",
        "Long diet trials with hard outcomes are rare, so most evidence is observational, with recall errors and confounding.",
        "Food has no measurable effect on health.",
        "Nutrition studies are always industry funded.",
      ],
      answer: 1,
      explanation: md`People cannot be kept on assigned diets for decades, so the field relies on cohorts and questionnaires, which are noisy and confounded.`,
      concepts: ["pl23.nutrition-epidemiology"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl23-l03-q2",
      type: "numeric",
      prompt: md`A habit is reported to raise the risk of a condition by 25 % (RR = 1.25). The baseline risk is 4 %. How many people would need to have the habit for one extra case (number needed to harm)?`,
      answer: 100,
      tolerance: { abs: 1 },
      unit: "people",
      explanation: md`$\text{ARI} = 4 \times 0.25 = 1$ percentage point $= 0.01$; $\text{NNH} = 1/0.01 = 100$.`,
      concepts: ["pl23.relative-absolute-risk"],
      difficulty: 2,
    },
    {
      id: "pl23-l03-q3",
      type: "mcq",
      prompt: "What does it mean that IARC classifies processed meat as Group 1?",
      options: [
        "It is as dangerous as tobacco.",
        "There is sufficient evidence that it can cause cancer (colorectal), regardless of how large the risk is.",
        "It is banned in most countries.",
        "It is the most dangerous food.",
      ],
      answer: 1,
      explanation: md`IARC groups rank the certainty of the evidence, not the size of the risk.`,
      concepts: ["pl23.nutrition-consensus", "pl23.diet-claim-check"],
      difficulty: 1,
    },
    {
      id: "pl23-l03-q4",
      type: "multi",
      prompt: "Which nutrition findings are well established? (Select all that apply.)",
      options: [
        "Sugar-sweetened drinks are linked to weight gain and type 2 diabetes.",
        "A low-carb diet produces far more weight loss than a low-fat diet.",
        "Industrial trans fats harm the heart.",
        "Eating within an 8-hour window burns fat regardless of calories.",
        "Body weight changes when energy intake and expenditure differ over time.",
      ],
      answer: [0, 2, 4],
      explanation: md`DIETFITS found similar weight loss on low-carb and low-fat; time-restricted eating trials found little extra effect at equal calories.`,
      concepts: ["pl23.nutrition-consensus"],
      difficulty: 2,
    },
    {
      id: "pl23-l03-q5",
      type: "mcq",
      prompt: "What did Kevin Hall's 2019 inpatient trial find?",
      options: [
        "Ultra-processed food has the same effect as unprocessed food when calories match.",
        "On an ultra-processed diet, people ate about 500 kcal a day more and gained weight, compared with an unprocessed diet.",
        "Ultra-processed food causes cancer.",
        "Participants preferred the unprocessed diet.",
      ],
      answer: 1,
      explanation: md`Twenty adults, two weeks on each diet, eating as much as they wanted: about 500 kcal a day more on the ultra-processed diet. Small and short, but randomised.`,
      concepts: ["pl23.ultra-processed"],
      difficulty: 2,
    },
    {
      id: "pl23-l03-q6",
      type: "order",
      prompt: "Order these types of evidence from weakest to strongest for a claim that a food prevents disease in people.",
      items: [
        "A personal testimonial",
        "A study of cells in a dish",
        "A large cohort study",
        "A randomised trial with disease as the outcome",
      ],
      explanation: md`Testimonial, cell study, cohort (association in people), randomised trial (causal, with the outcome that matters).`,
      concepts: ["pl23.diet-claim-check"],
      difficulty: 1,
    },
    {
      id: "pl23-l03-q7",
      type: "mcq",
      prompt: "Schoenfeld and Ioannidis (2013) found that 40 of 50 cookbook ingredients had been linked to cancer risk. What is the main lesson?",
      options: [
        "Almost all food causes cancer.",
        "Single observational associations are cheap and unreliable; look for consistent, large, replicated effects.",
        "Cookbooks are dangerous.",
        "Cancer research should stop studying diet.",
      ],
      answer: 1,
      explanation: md`With enough foods, diseases and studies, weak associations appear everywhere; most shrank in meta-analyses.`,
      concepts: ["pl23.nutrition-epidemiology"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl23-l03-f1", front: "Why are most single nutrition findings unreliable?", back: "They come from observational questionnaire studies with recall error, confounding and many comparisons.", concepts: ["pl23.nutrition-epidemiology"] },
    { id: "pl23-l03-f2", front: "'Is everything we eat associated with cancer?' (2013): the finding", back: "40 of 50 cookbook ingredients had studies linking them to cancer risk, mostly weak effects.", concepts: ["pl23.nutrition-epidemiology"] },
    { id: "pl23-l03-f3", front: "Formula: absolute risk increase from a relative risk", back: md`$\text{ARI} = p_0(\text{RR} - 1)$, where $p_0$ is the baseline risk.`, concepts: ["pl23.relative-absolute-risk"] },
    { id: "pl23-l03-f4", front: "Number needed to harm", back: md`$1/\text{ARI}$ (ARI as a fraction): how many must be exposed for one extra case.`, concepts: ["pl23.relative-absolute-risk"] },
    { id: "pl23-l03-f5", front: "Processed meat (IARC 2015): classification", back: "Group 1: sufficient evidence it can cause colorectal cancer.", concepts: ["pl23.nutrition-consensus"] },
    { id: "pl23-l03-f6", front: "Processed meat (IARC 2015): size of the effect", back: "About 18 % higher relative risk per 50 g a day, roughly 5 % to 6 % lifetime.", concepts: ["pl23.relative-absolute-risk"] },
    { id: "pl23-l03-f7", front: "What do IARC groups rank?", back: "How certain the evidence is that something can cause cancer, not how big the risk is.", concepts: ["pl23.diet-claim-check"] },
    { id: "pl23-l03-f8", front: "DIETFITS (2018): low-carb versus low-fat", back: "Similar weight loss after a year (about 5 to 6 kg); adherence matters more than the type.", concepts: ["pl23.nutrition-consensus"] },
    { id: "pl23-l03-f9", front: "Hall 2019 ultra-processed trial: key result", back: "About 500 kcal a day more eaten on the ultra-processed diet, with weight gain.", concepts: ["pl23.ultra-processed"] },
    { id: "pl23-l03-f10", front: "Who created the NOVA classification of food processing?", back: "Carlos Monteiro, University of São Paulo, around 2009.", concepts: ["pl23.ultra-processed"] },
    { id: "pl23-l03-f11", front: "Why does industry funding call for care rather than rejection?", back: "It can shape questions, framing and publication, but does not by itself make data false: check design and independent replication.", concepts: ["pl23.diet-claim-check"] },
    { id: "pl23-l03-f12", front: "A relative forwards 'X doubles your cancer risk!'. Your first question?", back: "Double from what baseline? Then ask what kind of study it was.", concepts: ["pl23.relative-absolute-risk", "pl23.diet-claim-check"] },
  ],
};

export default lesson;
