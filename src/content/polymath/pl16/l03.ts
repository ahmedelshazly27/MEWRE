import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl16-l03",
  title: "Germs, vaccines and how medicine learned to test itself",
  summary:
    "Why, for most of history, doctors could not tell which treatments worked; Semmelweis and handwashing in Vienna, and why he was rejected; Pasteur, Koch and germ theory; Jenner, variolation and the eradication of smallpox; how the fair test was invented, from Lind's scurvy sailors to the 1948 streptomycin trial; vaccine efficacy and herd immunity with real numbers; and the autism myth.",
  minutes: 35,
  takeaway:
    "Medicine became reliable when it stopped trusting authority and anecdote and started comparing groups fairly: germ theory told it what to fight, and the randomised trial told it what works.",
  apply:
    "The next time a health or performance claim reaches your family WhatsApp group, ask three questions before reacting: compared with what, in how many people, and was the comparison randomised? Reply only if you can answer them.",
  objectives: [
    "You can tell the Semmelweis story with his numbers and explain why a correct idea was rejected.",
    "You can explain germ theory (Pasteur and Koch) and how vaccination works, from Jenner to smallpox eradication in 1980.",
    "You can explain why randomisation, a control group and blinding are needed, and compute vaccine efficacy and a herd immunity threshold.",
    "You can answer the vaccines-and-autism claim accurately.",
  ],
  concepts: [
    { id: "pl16.germ-theory", name: "Germ theory of disease", description: "Many diseases are caused by specific microorganisms that spread between people; established in the 1860s to 1880s by Louis Pasteur and Robert Koch, replacing the idea of 'bad air' (miasma).", competency: "pl-science", related: ["pl16.semmelweis-reflex", "pl16.vaccination"] },
    { id: "pl16.semmelweis-reflex", name: "The Semmelweis story (and reflex)", description: "Ignaz Semmelweis cut maternal deaths in Vienna in 1847 with handwashing but was rejected; the 'Semmelweis reflex' is a popular term for rejecting evidence that contradicts established beliefs.", competency: "pl-science", related: ["pl16.germ-theory"] },
    { id: "pl16.vaccination", name: "Vaccination", description: "Training the immune system with a harmless version or part of a germ so it responds fast to the real one; begun by Edward Jenner with cowpox in 1796, it led to the eradication of smallpox, declared in 1980.", competency: "pl-science", related: ["pl16.herd-immunity", "pl16.germ-theory"] },
    { id: "pl16.herd-immunity", name: "Herd immunity threshold", description: "When the share of immune people exceeds 1 minus 1 over R0, each case infects fewer than one other on average and outbreaks die out; about 92 to 95 per cent for measles.", competency: "pl-science", related: ["pl16.vaccination"] },
    { id: "pl16.rct", name: "Randomised controlled trial", description: "A fair test: people are assigned to treatment or control by chance, ideally blinded, so that the groups differ only in the treatment; the first landmark medical example was the 1948 streptomycin trial.", competency: "pl-science", related: ["pl16.vaccination"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Invisible killers and the fair test",
      blocks: [
        {
          kind: "md",
          md: md`### A puzzle to start

For most of history, a sick person who saw a doctor was not clearly better off than one who did not. Bloodletting was standard treatment for many illnesses in Europe for some two thousand years. Doctors were not stupid; they saw patients recover after treatment and concluded the treatment worked. **Why could clever, careful people be wrong for so long?**

Two things were missing: knowing **what** causes disease, and a way to tell **whether** a treatment works. This lesson is about how both were found.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Ignaz Semmelweis?",
          md: md`**When and where:** Vienna, 1840s, capital of the Austrian Empire and a centre of European medicine. Hospitals were where the poor went to give birth; the rich gave birth at home. Nobody knew about germs; disease was blamed on "miasma" (bad air) or on the patient's constitution. **Who:** Ignaz Semmelweis (1818 to 1865), a Hungarian doctor working in the maternity wards of the **Vienna General Hospital**. **Why it matters:** he found how to stop a disease that was killing mothers, twenty years before anyone could explain why his method worked, and his career shows how evidence can lose to authority.`,
        },
        {
          kind: "md",
          md: md`### Semmelweis and the two clinics

The Vienna hospital had **two maternity clinics**. Women were admitted to them on alternate days, almost like a random allocation. The **First Clinic** was staffed by doctors and medical students; the **Second** by midwives. Many more mothers died of **childbed fever** (puerperal fever) in the First Clinic, and women begged not to be admitted there.

Semmelweis eliminated explanations one by one: crowding, climate, birth position, a priest's bell. Then in 1847 his colleague **Jakob Kolletschka** cut his finger during an autopsy and died of an illness like childbed fever. Semmelweis saw the difference: doctors and students came **from dissecting corpses** to examine women in labour; midwives did not. He proposed that "cadaverous particles" on the hands caused the disease.

In May 1847 he ordered everyone to wash their hands in a **chlorinated lime** solution before examining patients. Deaths in the First Clinic fell sharply.`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "Maternal deaths in the two Vienna clinics (% of births)",
          xKey: "year",
          xLabel: "Year",
          yLabel: "Deaths (% of births)",
          series: [
            { key: "first", label: "First Clinic (doctors)" },
            { key: "second", label: "Second Clinic (midwives)" },
          ],
          data: [
            { year: "1846", first: 11.4, second: 2.8 },
            { year: "1847", first: 5.0, second: 1.0 },
            { year: "1848", first: 1.3, second: 1.3 },
          ],
          caption: "Figures as usually reported from Semmelweis's own tables (1846: 459 deaths in 4,010 births in the First Clinic; 105 in 3,754 in the Second). Handwashing began in May 1847, so 1847 is a mixed year. By 1848 the two clinics were equal.",
        },
        {
          kind: "md",
          md: md`### Why he was rejected

The data were clear, yet many senior doctors rejected him. Several reasons combined:

- **No mechanism.** Without germ theory, "invisible particles" sounded like speculation.
- **It blamed the doctors.** Accepting him meant accepting that physicians had killed their patients.
- **He communicated badly.** He published his full account only in 1861, and attacked critics in angry open letters.
- **Politics.** After the 1848 revolutions in the Austrian Empire, a Hungarian with liberal sympathies had few protectors in Vienna, and his contract was not renewed.

He returned to Hungary, became increasingly erratic, and in 1865 was committed to an asylum, where he died two weeks later, probably of an infected wound after being beaten. The **"Semmelweis reflex"** is a popular (not technical) name for rejecting new evidence because it contradicts established norms.`,
        },
        {
          kind: "explain",
          prompt: "Why did the two-clinic set-up let Semmelweis see what nobody else could, and why was that still not enough to convince people?",
          answer: "Because women were assigned to the clinics on alternate days, the two groups were similar in everything except who examined them, which made the comparison close to a fair test. The difference in deaths pointed to the staff, and the drop after handwashing confirmed it. But evidence without a mechanism is easy to dismiss, especially when it is uncomfortable for the people judging it and is presented badly. Data persuade best with an explanation, good communication and allies.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Louis Pasteur and Robert Koch?",
          md: md`**When and where:** France and Germany, 1860s to 1880s, rival nations that fought the Franco-Prussian War of 1870 to 1871, a rivalry that coloured the scientific competition between the two men. **Louis Pasteur** (1822 to 1895), a French chemist, showed that fermentation and spoilage are caused by living microbes, and with his swan-necked flasks (around 1859 to 1862) that broth stays sterile if microbes from the air cannot reach it, defeating the old idea of spontaneous generation. He gave his name to **pasteurisation** and made a rabies vaccine in 1885. **Robert Koch** (1843 to 1910), a German country doctor turned researcher, proved that a specific bacterium causes anthrax (1876) and identified the bacterium that causes **tuberculosis** (1882), the biggest killer of his time. His criteria for linking a microbe to a disease are known as **Koch's postulates**.`,
        },
        {
          kind: "md",
          md: md`### Germ theory

**Germ theory** says that many diseases are caused by specific microorganisms (bacteria, viruses, fungi, parasites) that invade the body and spread between people. It replaced **miasma theory** and explained Semmelweis after the fact: the "particles" were bacteria (we now know mainly streptococci) carried on doctors' hands.

Germ theory changed everything downstream: antiseptic surgery, clean water and sewers, food safety, and, above all, a target for vaccines and antibiotics. It also raised life expectancy more than almost any medical treatment, through hygiene and public health.

### Vaccination: training the immune system

Your **immune system** learns. After it fights a germ once, memory cells recognise it and respond fast the next time. A **vaccine** gives the immune system a harmless version or part of a germ, so it learns without the disease.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Edward Jenner, and what was variolation?",
          md: md`**What was going on:** **smallpox** was one of the deadliest diseases in history, killing roughly a quarter to a third of those infected and scarring or blinding many survivors. In China, India, Africa and the **Ottoman Empire**, people practised **variolation**: deliberately infecting someone with material from a mild smallpox case, which usually caused a milder illness and lifelong protection, at a small risk of death. **Lady Mary Wortley Montagu**, wife of the British ambassador in Constantinople (Istanbul), saw it there, had her son variolated in 1718 and promoted it in England from 1721. **Who:** Edward Jenner (1749 to 1823), an English country doctor in Gloucestershire. **What he did:** milkmaids who caught **cowpox**, a mild disease, seemed immune to smallpox. On 14 May 1796 he inoculated an eight-year-old boy, James Phipps, with cowpox material, later exposed him to smallpox, and the boy did not fall ill. "Vaccine" comes from *vacca*, Latin for cow.`,
        },
        {
          kind: "timeline",
          title: "How medicine learned",
          events: [
            { year: 1747, label: "Lind's scurvy trial", detail: "Twelve sailors, six treatments; citrus wins." },
            { year: 1796, label: "Jenner's cowpox vaccination", detail: "James Phipps, Gloucestershire." },
            { year: 1847, label: "Semmelweis introduces handwashing", detail: "Vienna General Hospital." },
            { year: 1862, label: "Pasteur's flask experiments", detail: "Microbes come from microbes (about 1859 to 1862)." },
            { year: 1882, label: "Koch identifies the tuberculosis bacterium", detail: "Berlin." },
            { year: 1928, label: "Fleming notices penicillin", detail: "Made into a medicine in the 1940s." },
            { year: 1948, label: "Streptomycin randomised trial", detail: "Medical Research Council, Britain." },
            { year: 1980, label: "Smallpox declared eradicated", detail: "World Health Organization." },
          ],
          caption: "Anchor dates: 1796 (Jenner), 1847 (Semmelweis), 1948 (the first landmark randomised trial), 1980 (smallpox gone).",
        },
        {
          kind: "md",
          md: md`### Smallpox: the only human disease eradicated

In 1967 the **World Health Organization** (WHO, the United Nations' health agency) launched an intensified campaign. Instead of vaccinating everyone, teams found each case and vaccinated the people around it (**ring vaccination**). The last natural case was in **Somalia in 1977**, and in **1980** the WHO declared smallpox eradicated. A disease that killed hundreds of millions of people in the twentieth century alone no longer exists in nature.

### The fair test

Knowing the cause was half the story. The other half was learning to tell whether a treatment works. People recover from most illnesses anyway, they feel better when they expect to (the **placebo effect**), and doctors give new treatments to the patients they think will do well. All three make bad treatments look good.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was James Lind, and what was the 1948 trial?",
          md: md`**James Lind** (1716 to 1794) was a Scottish surgeon in the British Royal Navy, at a time when **scurvy** (we now know: vitamin C deficiency) killed huge numbers of sailors on long voyages. In 1747, on HMS Salisbury, he took twelve sailors with scurvy and gave pairs of them six different treatments. The two given oranges and lemons recovered fast. It was not randomised and very small, but it was a **comparison of groups**. **The 1948 trial:** after the Second World War, Britain's **Medical Research Council** tested the new antibiotic **streptomycin** on tuberculosis. Supply was scarce, so not everyone could have it anyway. The statistician **Austin Bradford Hill** used **random numbers in sealed envelopes** to decide who got it. It is widely regarded as the first landmark randomised controlled trial in medicine.`,
        },
        {
          kind: "flow",
          title: "The randomised controlled trial",
          steps: [
            { label: "Define the question", detail: "Which outcome, in whom, compared with what?" },
            { label: "Randomise", detail: "Chance, not the doctor, decides who gets the treatment, so the groups are alike in everything else, known and unknown." },
            { label: "Blind", detail: "If possible, patients and assessors do not know who got what (placebo), so expectations do not bias results." },
            { label: "Follow both groups", detail: "Count outcomes the same way in each group." },
            { label: "Compare", detail: "The difference between groups, beyond chance, is the effect of the treatment." },
          ],
          caption: "Randomisation is the key step: it handles confounders you did not think of (pl08).",
        },
        {
          kind: "explain",
          prompt: "Why is randomisation more powerful than carefully matching the two groups on age, sex and severity?",
          answer: "Matching only balances the factors you know about and can measure. Randomisation balances, on average, every factor, including the ones nobody has thought of, such as genetics, diet or the doctor's hunch about who will do well. It also stops the person choosing from steering healthier patients into the treatment group. That is why a randomised trial can support a causal claim that observational data cannot.",
        },
        { kind: "sources", refs: ["pl16-r6", "pl16-r7", "pl16-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Reading trial numbers",
      blocks: [
        {
          kind: "md",
          md: md`### Vaccine efficacy

Efficacy is the **reduction in risk** in the vaccinated group compared with the unvaccinated group in a trial:`,
        },
        { kind: "equation", formula: "pl16-vaccine-efficacy" },
        {
          kind: "worked",
          mode: "worked",
          title: "The 2020 Pfizer-BioNTech COVID-19 trial",
          given: md`In the main trial (Polack and colleagues, 2020), about 43,500 people were randomised roughly equally to vaccine or placebo. In the primary analysis there were **8** confirmed COVID-19 cases in the vaccine group and **162** in the placebo group. Assume equal group sizes.`,
          steps: [
            { md: md`**Equal groups:** the attack rate ratio is simply the ratio of case counts, $8/162 = 0.049$.` },
            { md: md`**Efficacy:** $VE = 1 - 0.049 = 0.95$, that is **95 per cent**.` },
            { md: md`**Absolute risk:** 162 cases among about 18,000 assessed placebo recipients is under 1 per cent over the follow-up period. So "95 per cent" is a **relative** reduction; the absolute reduction over those few months was below 1 percentage point.` },
            { md: md`**What it does not say:** that 5 per cent of vaccinated people will get ill. It says the vaccinated group's risk was 5 per cent of the placebo group's, over that period, against that variant.` },
          ],
          result: md`Always ask for both numbers: relative risk reduction (95 per cent) and absolute risk reduction (under 1 point over a few months, in that trial). Both are true; each alone misleads.`,
        },
        {
          kind: "md",
          md: md`### Herd immunity

**R0** (said "R nought") is the average number of people one case infects in a population with no immunity. If a fraction $p$ is immune, each case infects $R_0(1-p)$ on average. An outbreak shrinks when that is below 1:`,
        },
        { kind: "equation", formula: "pl16-herd-immunity" },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: measles and seasonal flu",
          given: md`Measles has one of the highest R0 values known, commonly quoted as 12 to 18. Seasonal flu is often around 1.3.`,
          steps: [
            { md: md`Measles, R0 = 15: $p_c = 1 - 1/15$.` },
            { md: md`$p_c = 0.933$, about 93 per cent.`, hidden: true, check: { prompt: "Herd immunity threshold for R0 = 15 (as a fraction)", answer: 0.933, tolerance: { abs: 0.005 } } },
            { md: md`Flu, R0 = 1.3: $p_c = 1 - 1/1.3$.` },
            { md: md`$p_c = 0.23$, about 23 per cent.`, hidden: true, check: { prompt: "Herd immunity threshold for R0 = 1.3 (as a fraction)", answer: 0.23, tolerance: { abs: 0.01 } } },
          ],
          result: md`This is why measles comes back when vaccination coverage slips only a few points below about 95 per cent, while flu's threshold is low but flu keeps changing, so immunity fades. The simple formula assumes random mixing and lasting immunity; real thresholds vary.`,
        },
        {
          kind: "question",
          question: {
            id: "pl16-l03-p1",
            type: "numeric",
            prompt: md`A trial randomises 10,000 people to a new vaccine and 10,000 to placebo. There are 20 cases in the vaccine group and 100 in the placebo group. What is the vaccine efficacy, in per cent?`,
            answer: 80,
            tolerance: { abs: 0.5 },
            unit: "%",
            explanation: md`$ARV = 20/10{,}000 = 0.2\%$, $ARU = 100/10{,}000 = 1\%$. $VE = 1 - 0.2/1 = 0.8$, so 80 per cent. Absolute risk reduction: 0.8 percentage points.`,
            concepts: ["pl16.vaccination", "pl16.rct"],
            difficulty: 1,
          },
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Numbers to check before quoting",
          md: md`- The Semmelweis percentages are as usually reported from his 1861 book; monthly figures vary and some secondary sources round differently.
- Smallpox death tolls ("about 300 million in the twentieth century") are widely quoted estimates, not counts.
- The 1948 streptomycin trial is usually described as 107 patients with deaths at six months of about 7 per cent with streptomycin versus about 27 per cent with bed rest alone; check the BMJ paper for exact numbers before citing them.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Myths, the evidence ladder and using it at home and at work",
      blocks: [
        {
          kind: "md",
          md: md`### The vaccines and autism myth

In 1998 the British doctor **Andrew Wakefield** and colleagues published a paper in *The Lancet* (a leading medical journal) on **12 children**, suggesting a link between the MMR vaccine (measles, mumps, rubella) and autism. Vaccination rates fell in Britain and measles returned. Investigations found serious ethical breaches and misrepresented data; *The Lancet* **retracted** the paper in 2010, and Wakefield was struck off the UK medical register the same year. Since then, large studies have found **no link**: a Danish study of about 650,000 children (Hviid and colleagues, 2019) found no increased autism risk with MMR.

The pattern repays study: a small, uncontrolled study; a frightening, simple story; a real coincidence of timing (autism signs often become noticeable at the age vaccines are given); slow, careful rebuttal.

### Non-examples: things that look like evidence

| Looks like evidence | Why it is not enough |
|---|---|
| "My uncle took it and recovered" | Most people recover anyway; no comparison group. |
| "Doctors have used it for centuries" | Bloodletting was used for two thousand years. |
| "A study found a link" (observational) | Healthier or richer people may choose the treatment; confounding (pl08). |
| "Natural, so it is safe" | Smallpox, arsenic and many poisons are natural. |

### The evidence ladder

Roughly from weakest to strongest for "does this treatment work?": anecdote and expert opinion; case series; observational studies; randomised controlled trials; **systematic reviews** that pool many trials (the **Cochrane** collaboration, founded in 1993, specialises in these). Higher is not always available or ethical (nobody randomises people to smoke), and a large, well-done observational study can beat a tiny trial. But the ladder is the right default.

**Say it well:** "Medicine only became reliable when it started comparing groups fairly. Semmelweis had the numbers in 1847 and was ignored, because the evidence was uncomfortable. That is why I always ask: compared with what?"`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Where health claims go wrong",
          md: md`- **Relative without absolute.** "Halves your risk" may mean from 2 in 10,000 to 1 in 10,000.
- **Surrogate outcomes.** A drug that lowers a blood marker may not lower deaths. Ask whether the trial measured what you care about.
- **Antibiotics for viruses.** Colds and flu are viral; antibiotics do not help and add selection pressure for resistance (lesson 1).
- **Uncomfortable evidence.** The Semmelweis lesson applies to ministries too: a finding that implicates the people judging it needs extra care in how it is presented.`,
        },
        { kind: "xref", to: "pl08-l02", note: "Correlation, confounders and the replication crisis: the statistical side of why trials are randomised." },
        { kind: "xref", to: "pl02.base-rate", note: "Base rates: why a positive screening test for a rare condition is often a false alarm." },
        {
          kind: "question",
          question: {
            id: "pl16-l03-p2",
            type: "short",
            prompt: md`Your department plans to introduce a new maintenance procedure across 40 solar sites and judge it by comparing this year's output with last year's. Using what you learned from Semmelweis, Lind and the 1948 trial, write 100 to 150 words proposing a fairer test. Say what could fool the simple comparison and how your design handles it.`,
            rubric: [
              "Names at least two things that could fool a before-and-after comparison (weather, irradiance, dust storms, other changes, regression to the mean).",
              "Proposes a control group: some sites keep the old procedure during the same period.",
              "Proposes random assignment of sites (or a fair rule such as alternation), not choosing the best-run sites for the new procedure.",
              "Defines the outcome measure in advance (for example performance ratio or availability) and measures it the same way in both groups.",
              "Mentions blinding where possible, or an independent assessor of the data.",
            ],
            modelAnswer: md`A before-and-after comparison could be fooled by a sunnier or less dusty year, by other changes made at the same time (new inverters, a new O&M contractor), and by regression to the mean if we start with the worst sites. A fairer test: randomly assign 20 of the 40 sites to the new procedure and keep 20 on the old one for the same twelve months, as Semmelweis's two clinics differed only in who examined patients. Before starting, fix the outcome measure (weather-corrected performance ratio and availability) and the analysis. Measure both groups the same way from SCADA data, and have someone who does not know which sites got the new procedure run the analysis. If the difference is clear after a year, roll it out; if not, we have saved the cost of a procedure that only looked good.`,
            explanation: md`The core moves are the same in medicine and in operations: a concurrent control group, random or fair assignment, a pre-defined outcome, and a blind assessor.`,
            concepts: ["pl16.rct"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl16-r6", "pl16-r7", "pl16-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl16-l03-q1",
      type: "mcq",
      prompt: "What difference between Vienna's two maternity clinics led Semmelweis to his explanation of childbed fever?",
      options: [
        "The First Clinic was more crowded",
        "Doctors and students in the First Clinic came from autopsies to examine women; midwives in the Second did not",
        "The Second Clinic had better ventilation",
        "Women in the First Clinic were poorer",
      ],
      answer: 1,
      explanation: md`He had ruled out crowding and climate; Kolletschka's death after an autopsy cut pointed to material carried on hands from corpses.`,
      concepts: ["pl16.semmelweis-reflex"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl16-l03-q2",
      type: "multi",
      prompt: "Why was Semmelweis's finding rejected by many doctors at the time? (Select all that apply.)",
      options: [
        "There was no accepted mechanism, because germ theory did not yet exist",
        "It implied that doctors were causing their patients' deaths",
        "His data showed no difference between the clinics",
        "He published slowly and attacked critics angrily",
        "Handwashing had already been proven useless",
      ],
      answer: [0, 1, 3],
      explanation: md`No mechanism, an uncomfortable implication and poor communication (plus politics after 1848). His data were strong.`,
      concepts: ["pl16.semmelweis-reflex"],
      difficulty: 2,
    },
    {
      id: "pl16-l03-q3",
      type: "order",
      prompt: "Put these in order, oldest first.",
      items: [
        "Jenner vaccinates James Phipps with cowpox",
        "Semmelweis introduces handwashing in Vienna",
        "Koch identifies the tuberculosis bacterium",
        "The Medical Research Council's streptomycin trial",
        "Smallpox is declared eradicated",
      ],
      explanation: md`1796, 1847, 1882, 1948, 1980.`,
      concepts: ["pl16.vaccination", "pl16.germ-theory", "pl16.rct"],
      difficulty: 2,
    },
    {
      id: "pl16-l03-q4",
      type: "numeric",
      prompt: md`A disease has $R_0 = 5$. What share of the population must be immune to stop outbreaks spreading, on the simple model? Give a percentage.`,
      answer: 80,
      tolerance: { abs: 0.5 },
      unit: "%",
      explanation: md`$p_c = 1 - 1/R_0 = 1 - 1/5 = 0.8$, so 80 per cent.`,
      concepts: ["pl16.herd-immunity"],
      difficulty: 1,
    },
    {
      id: "pl16-l03-q5",
      type: "mcq",
      prompt: "What is the main advantage of randomly assigning patients to treatment or control?",
      options: [
        "It makes the trial cheaper",
        "It balances, on average, all other factors between the groups, including unknown ones",
        "It guarantees the treatment works",
        "It removes the need for a control group",
      ],
      answer: 1,
      explanation: md`Randomisation handles confounders you did not measure or think of, and stops anyone steering healthier patients into one group.`,
      concepts: ["pl16.rct"],
      difficulty: 1,
    },
    {
      id: "pl16-l03-q6",
      type: "decision",
      prompt: md`A relative shares a message: "A study proved the MMR vaccine causes autism, do not vaccinate the baby." Your best response?`,
      options: [
        { text: "Forward it to be safe.", score: 0, feedback: "Spreads a retracted claim and can put the child at real risk of measles." },
        { text: "Explain gently that the 1998 study of 12 children was retracted for misconduct, that studies of hundreds of thousands of children found no link, and suggest asking the child's doctor.", score: 1, feedback: "Accurate, kind, and points to a trusted person rather than an argument." },
        { text: "Tell them they are ignorant.", score: 0.1, feedback: "True facts delivered this way rarely change minds; the Semmelweis story shows communication matters." },
      ],
      explanation: md`Correct the claim with the key facts (tiny study, retracted, large studies show no link), respectfully, and route the decision to the child's doctor.`,
      concepts: ["pl16.vaccination", "pl16.rct"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl16-l03-f1", front: "What did Semmelweis introduce in Vienna in 1847, and what happened?", back: "Handwashing in chlorinated lime before examining women; deaths from childbed fever in the doctors' clinic fell sharply.", concepts: ["pl16.semmelweis-reflex"] },
    { id: "pl16-l03-f2", front: "Why was Semmelweis's correct finding rejected?", back: "Mainly because there was no germ theory to explain it and it blamed doctors for patients' deaths.", concepts: ["pl16.semmelweis-reflex"] },
    { id: "pl16-l03-f3", front: "Germ theory of disease", back: "Many diseases are caused by specific microorganisms that spread between people (Pasteur and Koch, 1860s to 1880s).", concepts: ["pl16.germ-theory"] },
    { id: "pl16-l03-f4", front: "What did Pasteur's swan-necked flask experiments show?", back: "Broth stays sterile if microbes cannot reach it: life does not arise spontaneously; microbes come from microbes.", concepts: ["pl16.germ-theory"] },
    { id: "pl16-l03-f5", front: "Who and when: the first vaccination with cowpox", back: "Edward Jenner, English country doctor, 1796 (the boy James Phipps).", concepts: ["pl16.vaccination"] },
    { id: "pl16-l03-f6", front: "How does a vaccine work, in one sentence?", back: "It shows the immune system a harmless version or part of a germ so that memory cells respond fast to the real one.", concepts: ["pl16.vaccination"] },
    { id: "pl16-l03-f7", front: "Herd immunity threshold formula", back: md`$p_c = 1 - 1/R_0$; about 93 per cent for measles with $R_0 = 15$.`, concepts: ["pl16.herd-immunity"] },
    { id: "pl16-l03-f8", front: "Vaccine efficacy formula", back: md`$VE = 1 - ARV/ARU$: one minus the attack rate in the vaccinated over the attack rate in the unvaccinated.`, concepts: ["pl16.vaccination"] },
    { id: "pl16-l03-f9", front: "Why randomise in a trial rather than match groups?", back: "Randomisation balances unknown as well as known factors and stops anyone steering who gets the treatment.", concepts: ["pl16.rct"] },
    { id: "pl16-l03-f10", front: "What is widely regarded as the first landmark randomised controlled trial in medicine?", back: "The British Medical Research Council's 1948 trial of streptomycin for tuberculosis, designed by Austin Bradford Hill.", concepts: ["pl16.rct"] },
    { id: "pl16-l03-f11", front: "The MMR and autism claim: what is the status?", back: "From a 1998 paper on 12 children, retracted in 2010; large studies (650,000 Danish children) found no link.", concepts: ["pl16.vaccination"] },
    { id: "pl16-l03-f12", front: "At work, when would a before-and-after comparison of a new procedure mislead you?", back: "When something else changed in the same period (weather, staff, equipment); use a concurrent, randomly assigned control group.", concepts: ["pl16.rct"] },
  ],
};

export default lesson;
