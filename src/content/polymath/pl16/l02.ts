import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl16-l02",
  title: "DNA and genes: from Mendel's peas to the double helix",
  summary:
    "Why children resemble parents and yet siblings differ; Mendel's pea experiments and the 3 : 1 ratio; the race to the structure of DNA (Watson, Crick, Franklin and Wilkins) and the fair story of Photo 51; how the genetic code turns DNA into proteins; and genes and environment: what heritability means, why it is so often misread, and the Gulf case of recessive conditions and premarital screening.",
  minutes: 35,
  takeaway:
    "Genes are discrete units of DNA passed on in pairs, read in three-letter words to build proteins; they set possibilities and tendencies, and environment decides much of what becomes of them.",
  apply:
    "The next time someone says 'it is in his genes' or 'there is a gene for' a talent or a habit, ask one question: compared with whom, and in what environment? Note how the conversation changes.",
  objectives: [
    "You can explain Mendel's law of segregation with a Punnett square and compute the probabilities for a recessive trait between two carriers.",
    "You can tell the story of the DNA structure in 1953 fairly, including Rosalind Franklin's role.",
    "You can describe in plain words how DNA becomes protein (the central dogma and the triplet code).",
    "You can state what heritability is and the two classic ways it is misread.",
  ],
  concepts: [
    { id: "pl16.mendelian-inheritance", name: "Mendelian inheritance", description: "Gregor Mendel (1866): traits are passed on by discrete units (genes) that come in pairs, one from each parent; they separate in reproduction and do not blend, giving ratios such as 3 : 1.", competency: "pl-science", related: ["pl16.dna-structure", "pl16.natural-selection"] },
    { id: "pl16.dna-structure", name: "The double helix", description: "DNA is two strands wound round each other, held by base pairs (A with T, G with C); each strand is a template for copying the other (Watson and Crick, 1953, using data from Franklin and Wilkins).", competency: "pl-science", related: ["pl16.central-dogma", "pl16.mendelian-inheritance"] },
    { id: "pl16.central-dogma", name: "The central dogma and the genetic code", description: "Information flows DNA to RNA to protein; the code is read in three-letter 'words' (codons), 64 codons specifying 20 amino acids and stop signals.", competency: "pl-science", related: ["pl16.dna-structure"] },
    { id: "pl16.gene-environment", name: "Genes and environment", description: "Most traits come from many genes interacting with environment; a genetic condition can be prevented by environment (PKU and diet), and an environment change can shift a highly heritable trait (height and nutrition).", competency: "pl-science", related: ["pl16.heritability"] },
    { id: "pl16.heritability", name: "Heritability", description: "The share of the variation in a trait, within a given population and environment, that is associated with genetic differences. It is not the share of one person's trait caused by genes.", competency: "pl-science", related: ["pl16.gene-environment"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Mendel's units, the double helix and the code",
      blocks: [
        {
          kind: "md",
          md: md`### A puzzle to start

Your children will look like you and your wife, yet no two of them will be alike. Before 1900 the usual idea was **blending**: a child is a mix, like paint. But blending has a fatal flaw. Mix black and white paint and you never get pure white back. Yet blue eyes skip a generation and reappear. And Darwin's theory had a hole: if traits blend, any useful new variant would be diluted by half each generation and vanish before selection could act on it.

The answer came from a garden in a monastery.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Gregor Mendel?",
          md: md`**When and where:** Brno (then called Brünn), in Moravia, part of the Austrian Empire (today the Czech Republic), 1856 to 1863. **What was going on:** Europe was industrialising, and farmers and breeders wanted better crops and sheep; how traits passed on was a practical question. **Who:** Gregor Mendel (1822 to 1884), an Augustinian friar from a poor farming family, who had studied physics and mathematics in Vienna. In the monastery garden he crossed pea plants for about eight years, counting tens of thousands of plants. He presented his results in 1865 and published them in 1866. Almost nobody understood them. He became abbot in 1868 and stopped. In **1900**, three botanists (Hugo de Vries, Carl Correns and Erich von Tschermak) rediscovered the same laws and found his paper. **Why it matters:** he showed that inheritance comes in discrete units, which saved Darwin's theory.`,
        },
        {
          kind: "md",
          md: md`### Mendel's idea

Mendel chose peas with clear either-or traits: round or wrinkled seeds, yellow or green. He crossed pure round with pure wrinkled plants. All the offspring were round. Then he let those offspring self-fertilise. In the next generation, wrinkled seeds **came back**, in about one in four.

His explanation, in modern words:

- Each plant carries **two copies** of each unit (today: two **alleles** of a **gene**), one from each parent.
- One version can be **dominant** (round, R) over the other, **recessive** (wrinkled, r): Rr looks round.
- In making seeds and pollen, the two copies **separate** (the **law of segregation**), so each offspring gets one at random from each parent.

Cross two Rr plants and the possibilities are equally likely:

| | **R** (from father) | **r** (from father) |
|---|---|---|
| **R** (from mother) | RR (round) | Rr (round) |
| **r** (from mother) | Rr (round) | rr (wrinkled) |

Three round to one wrinkled. Mendel's actual count for seed shape: **5,474 round and 1,850 wrinkled**, a ratio of 2.96 : 1.`,
        },
        {
          kind: "explain",
          prompt: "How does Mendel's idea of discrete units explain why a trait can skip a generation, when blending cannot?",
          answer: "Under blending, a recessive trait would be diluted and lost. Under Mendel's model, the recessive allele is carried unchanged but hidden in Rr individuals, who look like the dominant type. When two carriers each pass on their hidden r, a quarter of their children are rr and the trait reappears intact. Units are shuffled, never mixed.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Were Mendel's numbers too good?",
          md: md`In 1936 the statistician **Ronald Fisher** (one of the founders of modern statistics and genetics) analysed Mendel's data and argued that they fitted the expected ratios **more closely than chance would usually allow**. Explanations offered range from unconscious bias in classifying borderline seeds, to an assistant who knew what was expected, to problems in Fisher's own assumptions. The debate is not settled. Nobody doubts that Mendel's laws are right; the question is how exactly his data were recorded.`,
        },
        {
          kind: "md",
          md: md`### What genes are made of: DNA

By the 1940s, experiments showed that genes are made of **DNA** (deoxyribonucleic acid), a long molecule in the nucleus of every cell. DNA is a chain of four chemical **bases**: **A** (adenine), **T** (thymine), **G** (guanine) and **C** (cytosine). The big question was its shape, because the shape would show how it copies itself.

In 1953 the answer was published: a **double helix**, two strands twisted round each other like a spiral staircase, held together by **base pairs**: A always pairs with T, and G with C. That pairing rule is the copying mechanism. Separate the strands, and each one is a template for rebuilding the other.

Watson and Crick ended their one-page paper in *Nature* (25 April 1953) with one of the most famous understatements in science:

> "It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism for the genetic material."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Watson, Crick, Franklin and Wilkins?",
          md: md`**When and where:** Britain, 1951 to 1953, after the Second World War, when physicists and chemists were moving into biology, and two laboratories were working on DNA. **At Cambridge** (the Cavendish Laboratory): **James Watson** (1928 to 2025), a young American biologist, and **Francis Crick** (1916 to 2004), a British physicist turned biologist. They built models rather than doing experiments. **At King's College London:** **Rosalind Franklin** (1920 to 1958), a British chemist and expert in X-ray crystallography (taking X-ray "photographs" of molecules), and **Maurice Wilkins** (1916 to 2004), a New Zealand-born British physicist. Franklin and Wilkins worked badly together. **Outcome:** Watson, Crick and Wilkins received the Nobel Prize in 1962. Franklin had died of ovarian cancer in 1958, aged 37; Nobel Prizes are not awarded after death.`,
        },
        {
          kind: "md",
          md: md`### The fair story of Photo 51

In May 1952, Franklin and her PhD student **Raymond Gosling** took an exceptionally clear X-ray image of DNA, now called **Photo 51**. Its X-shaped pattern signals a helix. In early 1953, Wilkins showed it to Watson **without Franklin's knowledge**. Crick also saw a research council report containing Franklin's measurements. These data gave Watson and Crick key dimensions for their model.

What historians broadly agree on: Franklin's data were essential; she did not know they had been shared; and Watson's 1968 bestseller *The Double Helix* portrayed her unfairly. What they debate: how close Franklin was to the structure herself (her notebooks show she was making progress), and whether "stolen" is the right word for an era when sharing between labs was informal. The three papers were published side by side in *Nature*: Watson and Crick's model, then experimental papers from Wilkins's group and from Franklin and Gosling. Franklin then went on to important work on the structure of viruses at Birkbeck College in London.`,
        },
        {
          kind: "timeline",
          title: "From peas to genomes",
          events: [
            { year: 1866, label: "Mendel publishes his pea experiments", detail: "Ignored for 34 years." },
            { year: 1900, label: "Mendel rediscovered", detail: "By de Vries, Correns and Tschermak." },
            { year: 1944, label: "DNA shown to carry genetic information", detail: "Oswald Avery and colleagues, New York, with bacteria." },
            { year: 1952, label: "Photo 51", detail: "Franklin and Gosling, King's College London." },
            { year: 1953, label: "The double helix", detail: "Watson and Crick's model, Nature, April 1953." },
            { year: 2003, label: "Human Genome Project completed", detail: "The sequence of about 3 billion base pairs." },
            { year: 2012, label: "CRISPR gene editing described", detail: "Jennifer Doudna and Emmanuelle Charpentier." },
          ],
          caption: "Anchor dates: 1866 (Mendel), 1953 (double helix), 2003 (the genome).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the Human Genome Project and CRISPR?",
          md: md`The **Human Genome Project** (1990 to 2003) was an international public research programme, led mainly by the United States and the United Kingdom, to read the full sequence of human DNA. It cost roughly USD 3 billion; a private company led by Craig Venter raced it in parallel, and a draft was announced jointly in 2000 to 2001. Today a genome can be sequenced for well under USD 1,000. **CRISPR** is a molecular tool, adapted from a bacterial defence system, that lets scientists cut DNA at a chosen place. The American biochemist **Jennifer Doudna** and the French microbiologist **Emmanuelle Charpentier** described how to programme it in 2012 and received the Nobel Prize in Chemistry in 2020. It makes editing genes far cheaper and more precise, which raises real ethical questions.`,
        },
        {
          kind: "md",
          md: md`### How DNA becomes you: the code

A **gene** is a stretch of DNA that carries the instructions for a protein (or for a working RNA molecule). **Proteins** do most of the work in cells: enzymes, hormones such as insulin, haemoglobin, muscle fibres. The flow of information is:`,
        },
        {
          kind: "flow",
          title: "The central dogma (Crick, 1958)",
          steps: [
            { label: "DNA", detail: "The archive: about 3 billion base pairs per set, two sets per cell." },
            { label: "Transcription", detail: "A gene is copied into a working message, messenger RNA." },
            { label: "Translation", detail: "Ribosomes read the RNA three letters at a time (codons)." },
            { label: "Protein", detail: "A chain of amino acids that folds into a working shape." },
          ],
          caption: "4 letters read in triplets give 64 codons for 20 amino acids plus stop signals. The code is almost the same in bacteria, plants and people: strong evidence for common descent.",
        },
        {
          kind: "md",
          md: md`Some numbers worth knowing: humans have roughly **20,000 protein-coding genes**, fewer than many expected (similar to a mouse). The protein-coding parts are only about **1 to 2 per cent** of the genome; much of the rest regulates when and where genes are switched on. **Mutations** are changes in the sequence, from copying errors or damage; most are harmless, some are harmful, a few are useful. They are the raw variation that natural selection (lesson 1) works on.`,
        },
        {
          kind: "explain",
          prompt: "Why did the double-helix structure immediately suggest how genes are copied?",
          answer: "Because the two strands are complementary: A always pairs with T and G with C. If you separate the strands, each one fully specifies its partner, so the cell can build two identical double helices from one. The structure itself carries the copying rule, which is why Watson and Crick could point to it in a single sentence.",
        },
        { kind: "sources", refs: ["pl16-r3", "pl16-r4"] },
      ],
    },
    {
      layer: "applied",
      title: "Probabilities, ratios and heritability with numbers",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Checking Mendel's 3 : 1",
          given: md`Mendel counted 5,474 round and 1,850 wrinkled seeds from Rr × Rr crosses. How close is that to 3 : 1?`,
          steps: [
            { md: md`**Total:** $5{,}474 + 1{,}850 = 7{,}324$ seeds.` },
            { md: md`**Expected round under 3 : 1:** $7{,}324 \times 3/4 = 5{,}493$; expected wrinkled $1{,}831$.` },
            { md: md`**Observed ratio:** $5{,}474 / 1{,}850 = 2.96$.` },
            { md: md`**Gap:** 19 seeds out of 7,324, about 0.3 per cent. With large counts, chance deviations are small relative to the total.` },
          ],
          result: md`A very close fit, as you would expect with thousands of seeds. (This is the kind of closeness Fisher found suspicious across all of Mendel's experiments taken together.)`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: two carriers of a recessive condition",
          given: md`Some inherited blood disorders, such as **sickle cell disease** and **beta-thalassaemia**, are recessive: a person is affected only with two copies of the variant (aa). Carriers (Aa) are usually healthy. Two carriers plan a family.`,
          steps: [
            { md: md`The Punnett square for Aa × Aa gives AA, Aa, Aa, aa, each with probability 1/4.` },
            { md: md`Probability that a given child is affected (aa):`, hidden: false },
            { md: md`$1/4 = 0.25$ for each child, independently.`, hidden: true, check: { prompt: "Probability a child is affected", answer: 0.25, tolerance: { abs: 0.01 } } },
            { md: md`Probability that none of three children is affected: $(3/4)^3$.` },
            { md: md`$(3/4)^3 = 27/64 \approx 0.42$.`, hidden: true, check: { prompt: "Probability none of three children is affected", answer: 0.42, tolerance: { abs: 0.01 } } },
            { md: md`Given a child is **not** affected, the chance that child is a carrier: of the three unaffected outcomes (AA, Aa, Aa), two are carriers.` },
            { md: md`$2/3 \approx 0.67$.`, hidden: true, check: { prompt: "Probability an unaffected child is a carrier", answer: 0.67, tolerance: { abs: 0.01 } } },
          ],
          result: md`"One in four" is per child, not "one in every four children". Families with three unaffected children and families with two affected ones are both common outcomes of the same odds.`,
        },
        {
          kind: "md",
          md: md`### The Gulf context

**Sickle cell** variants are common in regions where malaria was historically widespread (parts of Africa, the Mediterranean, the Middle East including parts of the Gulf, and India), and this is no accident: carriers (one copy) are **protected against severe malaria**. Natural selection favoured the carrier state, at the cost of affected children with two copies. It is a textbook case of how lesson 1 and lesson 2 connect.

**Marriage between relatives**, common in many Gulf families, raises the chance that both parents carry the same rare recessive variant, because they share ancestors. It does not create new risk out of nothing; it increases the chance that hidden variants meet. This is why many countries with high rates of consanguineous marriage run screening programmes.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting Kuwait specifics",
          md: md`Kuwait and other Gulf states run premarital or newborn screening for some inherited conditions, including blood disorders. The exact law, the year it began, which conditions are covered, and whether results bind the couple differ between countries and have changed over time. Check the current rules with the Ministry of Health before quoting specifics. The often-quoted extra risk for first-cousin couples (a few percentage points above the general background risk of a serious birth defect or genetic condition) comes from international reviews; local figures may differ.`,
        },
        {
          kind: "md",
          md: md`### Genes and environment: heritability

**Heritability** answers a narrow question: in **this population**, in **this environment**, what share of the **differences between people** in a trait goes with genetic differences?`,
        },
        { kind: "equation", formula: "pl16-heritability" },
        {
          kind: "worked",
          mode: "worked",
          title: "Highly heritable, and still changed by environment",
          given: md`In a well-fed population, adult height has a variance of 49 cm² (standard deviation 7 cm), of which about 39 cm² goes with genetic differences.`,
          steps: [
            { md: md`**Heritability:** $H^2 = V_G/V_P = 39/49 \approx 0.8$.` },
            { md: md`**What it says:** within this population, about 80 per cent of the **differences** in height go with genetic differences.` },
            { md: md`**What it does not say:** that 80 per cent of **your** height is from genes (a single person has no variance), or that height cannot change.` },
            { md: md`**The test:** over the twentieth century, better nutrition and health raised average adult height by several centimetres in most countries and by well over 10 cm in some (the NCD Risk Factor Collaboration, 2016), while heritability within each generation stayed high.` },
          ],
          result: md`A trait can be highly heritable **and** strongly shaped by environment. Heritability describes the spread within a group, not the average, and not what is possible.`,
        },
        {
          kind: "md",
          md: md`### A genetic disease prevented by diet: PKU

**Phenylketonuria (PKU)** is a recessive condition: the body cannot break down phenylalanine, an amino acid in protein foods. Untreated, it causes severe intellectual disability. Since the 1960s, newborns in many countries are screened with a heel-prick blood test, and affected babies get a special low-phenylalanine diet. With the diet, they develop normally. The gene is 100 per cent "the cause", and the environment (diet) is 100 per cent the cure. "Genetic" does not mean "unchangeable".`,
        },
        {
          kind: "question",
          question: {
            id: "pl16-l02-p1",
            type: "mcq",
            prompt: "The heritability of a trait in a population is 0.6. Which statement is correct?",
            options: [
              "60 per cent of each person's trait comes from genes",
              "About 60 per cent of the differences between people in that population and environment go with genetic differences",
              "The trait cannot be changed by environment",
              "60 per cent of people inherited the trait",
            ],
            answer: 1,
            explanation: md`Heritability is about variation in a group, in a given environment. It says nothing about one person and does not limit what an environmental change can do.`,
            concepts: ["pl16.heritability"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about genes without the myths",
      blocks: [
        {
          kind: "md",
          md: md`### Misconceptions and non-examples

| What people say | What is true |
|---|---|
| **"There is a gene for intelligence"** (or for leadership, or for being good at business) | Such traits are influenced by **thousands** of genetic variants, each with a tiny effect, plus environment. Single-gene traits are mostly rare conditions. |
| **"Genetic means fixed"** | PKU, glasses for short sight, insulin for type 1 diabetes: genetic conditions can be managed or prevented. |
| **"High heritability means environment does not matter"** | Height: heritable at about 0.8, and average height still rose by many centimetres with nutrition. |
| **"Epigenetics proves you inherit your parents' experiences"** | Chemical marks on DNA do change gene activity, and some effects across generations are seen in animals. In humans the evidence for inherited experience is limited and debated. Popular claims run far ahead of the science. |

**Non-example:** "He became a great engineer because his father was one" is **not** evidence for genes. Families share genes **and** homes, books, expectations and contacts. Separating them needs twin and adoption studies, which compare people with known differences in genes and environment.

**Say it well:** "Genes come in units that do not blend, which is why traits skip generations. But most things we care about are shaped by many genes and by environment together. PKU is my favourite example: a purely genetic disease that a diet prevents."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Where genetics talk goes wrong",
          md: md`- **Treating heritability as destiny.** The number describes a population in an environment, not a person.
- **Sharing "carrier" results carelessly.** A carrier is usually healthy. In family conversations about screening, accuracy and kindness both matter; offer the per-child probabilities, not "your children will be ill".
- **Using genetics to rank groups.** Variation within any human population is far larger than average differences between populations, and environments differ systematically between groups. Claims that rank peoples by genes are not supported by the science and have a dark history.`,
        },
        {
          kind: "xref",
          to: "pl08.correlation-causation",
          note: "Why 'it runs in the family' does not separate genes from environment: correlation, confounding and how twin and adoption studies try to fix it.",
        },
        {
          kind: "question",
          question: {
            id: "pl16-l02-p2",
            type: "short",
            prompt: md`A friend at a diwaniya says: "My son is bad at maths because I was bad at maths. It is genetic, nothing to do." In 100 to 150 words, reply in a warm, natural way that explains what genes do and do not decide, uses one concrete example, and ends with something useful for the son.`,
            rubric: [
              "Warm and respectful, no lecturing tone.",
              "Says that abilities like maths are influenced by many genes with small effects plus environment, not one gene.",
              "Points out that families share environment too (books, attitudes, teaching), so resemblance is not proof of genes.",
              "Uses one concrete example (PKU and diet, or height rising with nutrition) to show genetic does not mean fixed.",
              "Ends with a practical suggestion (practice, a good teacher, the parent's own attitude).",
            ],
            modelAnswer: md`"I understand, a lot of us feel that way about maths. Genes do play a part, but not as one 'maths gene': it is thousands of small influences, and they interact with how we learn. Families also share more than genes. If the father says 'we are not maths people', the son hears it every day, and that matters too.

There is a nice example from medicine: a genetic disease called PKU used to cause severe disability, and now babies are tested at birth and a special diet prevents it completely. Genetic does not mean fixed. Height is very heritable, yet people today are much taller than their great-grandparents because of food.

So I would not give up on him. A patient teacher, regular practice, and hearing from you that maths is learnable can change a lot. Maybe tell him you are learning something hard too."`,
            explanation: md`A strong answer corrects the "one gene, fixed fate" idea, separates genes from family environment, and turns the conversation towards what helps.`,
            concepts: ["pl16.gene-environment", "pl16.heritability"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl16-r3", "pl16-r4", "pl16-r5"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl16-l02-q1",
      type: "mcq",
      prompt: "Two pea plants, both Rr (round is dominant), are crossed. What share of offspring are expected to be wrinkled?",
      options: ["None", "One quarter", "One half", "Three quarters"],
      answer: 1,
      explanation: md`RR, Rr, Rr, rr: only rr is wrinkled, one in four. This is the 3 : 1 ratio.`,
      concepts: ["pl16.mendelian-inheritance"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl16-l02-q2",
      type: "mcq",
      prompt: "Why did Mendel's discrete units rescue Darwin's theory of natural selection?",
      options: [
        "They showed that species never change",
        "Under blending inheritance a new useful variant would be diluted away; discrete units keep it intact for selection to act on",
        "They proved that acquired traits are inherited",
        "They showed evolution has a direction",
      ],
      answer: 1,
      explanation: md`Blending halves a new variant every generation. Units are passed on whole, even when hidden in carriers, so variation is preserved.`,
      concepts: ["pl16.mendelian-inheritance", "pl16.natural-selection"],
      difficulty: 2,
    },
    {
      id: "pl16-l02-q3",
      type: "mcq",
      prompt: "What was Rosalind Franklin's main contribution to the discovery of the DNA structure?",
      options: [
        "She built the first double-helix model with Watson",
        "Her X-ray diffraction data, including Photo 51, gave key evidence and dimensions for the helix",
        "She discovered that genes are made of DNA in 1944",
        "She discovered the genetic code",
      ],
      answer: 1,
      explanation: md`Franklin (with Gosling) produced the X-ray data; Wilkins showed Photo 51 to Watson without her knowledge. Avery's group showed DNA carries genetic information (1944); the code was cracked in the 1960s by others.`,
      concepts: ["pl16.dna-structure"],
      difficulty: 1,
    },
    {
      id: "pl16-l02-q4",
      type: "order",
      prompt: "Order the flow of genetic information in a cell.",
      items: ["DNA", "Messenger RNA (transcription)", "Ribosome reads codons (translation)", "Protein"],
      explanation: md`The central dogma: DNA is transcribed to RNA, which is translated into protein.`,
      concepts: ["pl16.central-dogma"],
      difficulty: 1,
    },
    {
      id: "pl16-l02-q5",
      type: "numeric",
      prompt: md`Two carriers of a recessive condition have four children. What is the probability that none is affected? Give a decimal.`,
      answer: 0.316,
      tolerance: { abs: 0.005 },
      explanation: md`$(3/4)^4 = 81/256 = 0.316$. About a one-in-three chance of no affected child, even though the per-child risk is one in four.`,
      concepts: ["pl16.mendelian-inheritance"],
      difficulty: 2,
    },
    {
      id: "pl16-l02-q6",
      type: "multi",
      prompt: "Which statements about genes and environment are accurate? (Select all that apply.)",
      options: [
        "PKU is a genetic condition whose harm is prevented by a diet",
        "A heritability of 0.8 for height means height cannot be changed by nutrition",
        "Average heights rose substantially in the twentieth century in many countries",
        "Heritability describes variation within a population in a given environment",
        "Most complex traits are determined by a single gene",
      ],
      answer: [0, 2, 3],
      explanation: md`High heritability coexists with large environmental effects on the average. Complex traits are polygenic.`,
      concepts: ["pl16.gene-environment", "pl16.heritability"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl16-l02-f1", front: "Mendel's law of segregation", back: "Each parent has two copies of a gene and passes on one at random; the copies do not blend.", concepts: ["pl16.mendelian-inheritance"] },
    { id: "pl16-l02-f2", front: "Who and when: the laws of inheritance from pea experiments", back: "Gregor Mendel, a friar in Brno (Austrian Empire), published 1866; rediscovered 1900.", concepts: ["pl16.mendelian-inheritance"] },
    { id: "pl16-l02-f3", front: "Why can a recessive trait skip a generation?", back: "It is carried hidden in carriers (Aa) who look normal; two carriers can each pass it on, giving an aa child.", concepts: ["pl16.mendelian-inheritance"] },
    { id: "pl16-l02-f4", front: "DNA base-pairing rule", back: "A pairs with T; G pairs with C.", concepts: ["pl16.dna-structure"] },
    { id: "pl16-l02-f5", front: "Photo 51: who took it and why does it matter?", back: "Rosalind Franklin and Raymond Gosling (King's College London, 1952); it showed DNA is a helix and was shared with Watson without her knowledge.", concepts: ["pl16.dna-structure"] },
    { id: "pl16-l02-f6", front: "Why did the double helix immediately suggest how genes copy themselves?", back: "Each strand is the complement of the other, so either one is a template for rebuilding the pair.", concepts: ["pl16.dna-structure"] },
    { id: "pl16-l02-f7", front: "The genetic code is read in units of how many bases?", back: "Three (codons): 64 codons specify 20 amino acids plus stop signals.", concepts: ["pl16.central-dogma"] },
    { id: "pl16-l02-f8", front: "Heritability (definition)", back: "The share of variation in a trait, within a population and environment, that goes with genetic differences.", concepts: ["pl16.heritability"] },
    { id: "pl16-l02-f9", front: "Heritability: what is the classic misreading?", back: "Reading it as the share of one person's trait caused by genes, or as proof the trait cannot change.", concepts: ["pl16.heritability"] },
    { id: "pl16-l02-f10", front: "PKU teaches what about genes and environment?", back: "A purely genetic disease can be fully prevented by an environmental change (a low-phenylalanine diet).", concepts: ["pl16.gene-environment"] },
    { id: "pl16-l02-f11", front: "Why are sickle cell variants common where malaria was widespread?", back: "Carriers (one copy) are protected against severe malaria, so selection favoured the variant.", concepts: ["pl16.mendelian-inheritance", "pl16.natural-selection"] },
    { id: "pl16-l02-f12", front: "In a Gulf family conversation about premarital screening, what is the risk for each child of two carriers of a recessive disorder?", back: "One in four per child, independently; an unaffected child has a two-in-three chance of being a carrier.", concepts: ["pl16.mendelian-inheritance"] },
  ],
};

export default lesson;
