import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl17-l01",
  title: "Zero, place value and algebra: from India to Baghdad to Europe",
  summary:
    "Why ten symbols and a zero beat every older way of writing numbers; how the system travelled from India through Abbasid Baghdad and North Africa to Europe; and al-Khwarizmi's al-jabr: name the unknown, write the balance, restore and simplify.",
  minutes: 30,
  takeaway:
    "Place value with a zero turns arithmetic into a mechanical routine, and algebra turns a messy problem into a balance you can solve: both travelled from India through Baghdad to Europe.",
  apply:
    "This week, take one real choice at work or home that compares two offers (a contractor, a phone plan, a lease) and write it as an equation with a named unknown. Solve for the break-even point and note whether it changed your view.",
  objectives: [
    "You can explain what place value is and why zero as a placeholder makes written arithmetic easy.",
    "You can tell the story of the numerals from India (Brahmagupta) through Baghdad (al-Khwarizmi) to Europe (Fibonacci), in the right order.",
    "You can say what al-jabr and al-muqabala mean and solve a simple quadratic by completing the square.",
    "You can turn a two-offer decision from your work into an equation and find the break-even point.",
  ],
  concepts: [
    { id: "pl17.place-value", name: "Place value", description: "A digit's value depends on its position: in 2,025 the first 2 means two thousand and the second 2 means twenty. Ten symbols can write any number.", competency: "pl-math", related: ["pl17.zero"] },
    { id: "pl17.zero", name: "Zero, as placeholder and as number", description: "Zero first served as an empty-place marker (Babylon, India); Brahmagupta (628) treated it as a number with rules of arithmetic.", competency: "pl-math", related: ["pl17.place-value", "pl17.numeral-transmission"] },
    { id: "pl17.numeral-transmission", name: "The journey of the Hindu-Arabic numerals", description: "Indian numerals with zero reached Baghdad by the late eighth century, were explained by al-Khwarizmi, spread through North Africa and al-Andalus, and were popularised in Europe by Fibonacci (1202).", competency: "pl-math", related: ["pl17.zero", "pl17.algebra"] },
    { id: "pl17.algebra", name: "Algebra (al-jabr wa'l-muqabala)", description: "Name the unknown, write the condition as a balance, then restore (al-jabr: move subtracted terms across) and balance (al-muqabala: cancel like terms) until the unknown stands alone.", competency: "pl-math", related: ["pl17.completing-square", "pl17.numeral-transmission"] },
    { id: "pl17.completing-square", name: "Completing the square", description: "Al-Khwarizmi's method for equations like x² + 10x = 39: add (10/2)² to both sides to make a perfect square, (x + 5)² = 64, so x = 3.", competency: "pl-math", related: ["pl17.algebra"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The puzzle, the idea and the journey",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You write numbers every day in two scripts: ١٢٣ in an Arabic letter, 123 in an English email. Both come from the same invention, and its route passes through Baghdad. Knowing that story lets you speak about it accurately (it is a favourite topic, and often told wrongly). The second half of the lesson, algebra, is a habit you can use on Monday: name the unknown, write the balance, solve.`,
        },
        {
          kind: "md",
          md: md`### A puzzle first

Multiply **MMCCXLVII** by **XLIX**. Now multiply **2,247** by **49**.

The second takes you a minute on paper: $2{,}247 \times 49 = 110{,}103$. The first is almost impossible without converting. Romans did their sums on a counting board (an abacus) and used numerals only to **record** the result. The difference is not the shapes of the symbols. It is one idea: **place value**.

### Idea 1: place value and zero

| | |
|---|---|
| **Statement to memorise** | "In place value, a digit's worth depends on where it sits: each step to the left is worth ten times more. Zero holds an empty place." |
| **Mechanism** | $2{,}025 = 2\times1000 + 0\times100 + 2\times10 + 5\times1$. Because every position follows the same rule, one short multiplication table (up to $9\times9$) plus a fixed routine (carry, shift) multiplies any two numbers. Roman numerals are **additive** (X means ten wherever it sits), so there is no routine. |
| **Why zero matters** | Without a mark for an empty place, 25, 205 and 250 look alike. Zero first appeared as a **placeholder**; later it became a **number** you can add and multiply. |
| **Evidence strength** | **Solid.** This is history of mathematics on well-dated documents, with a few disputed early dates (see the callout below). |
| **Limits** | Base ten is a convention (probably from ten fingers). Babylon used base 60, computers use base 2. Place value works in any base. |
| **Non-example** | Tally marks, Roman numerals and Egyptian hieroglyphic numerals: each symbol has a fixed value, so the position tells you nothing. |
| **Say it well** | "The great invention was not the digits, it was place value with a zero: once position carries meaning, arithmetic becomes a routine a child can learn." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Babylonians, and why do we have 60 minutes?",
          md: md`**Babylon** was a city on the Euphrates, south of modern Baghdad, at the heart of ancient **Mesopotamia** (roughly today's Iraq). From about 2000 BCE its scribes wrote on clay tablets in cuneiform and counted in **base 60**: a place-value system, but without a true zero for most of its history, so a gap could be ambiguous. Late in the period (by about 300 BCE) scribes used a separator sign for an empty place in the middle of a number. Their base 60 survives in your watch (60 seconds, 60 minutes) and in the 360 degrees of a circle. It matters here because it shows place value is older than our digits, and that a placeholder is not yet a number.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Brahmagupta?",
          md: md`**Brahmagupta** (598 to about 668 CE) was an Indian astronomer and mathematician working in western India (Bhillamala, in today's Rajasthan) at a time when Indian astronomy was one of the most advanced in the world. In **628 CE** he wrote the *Brahmasphutasiddhanta*, which gives rules for calculating with zero as a **number**: a number plus zero is unchanged, a number times zero is zero, and negative numbers ("debts") obey sign rules. He also said zero divided by zero is zero, which modern mathematics rejects (it is undefined). He matters because he is the first known writer to treat zero as a quantity, not just a gap.`,
        },
        {
          kind: "explain",
          prompt: "Why is multiplying 2,247 by 49 easy while multiplying MMCCXLVII by XLIX is hard, even though both describe the same numbers?",
          answer: "In place value, every position follows the same rule (ten times the one to its right), so you can multiply digit by digit using a small table and then shift and add. Roman numerals are additive: a symbol's value does not depend on position, so there is no column structure to run a routine on. The power is in the system, not in the shapes of the digits.",
        },
        {
          kind: "timeline",
          title: "The road of the numerals and of algebra",
          events: [
            { year: -300, label: "Babylonian placeholder sign", detail: md`By about 300 BCE scribes mark an empty middle place in base 60.` },
            { year: 628, label: "Brahmagupta's rules for zero", detail: md`Zero treated as a number in the *Brahmasphutasiddhanta*.` },
            { year: 820, label: "Al-Khwarizmi in Baghdad", detail: md`About 820: books on Indian reckoning and on al-jabr.` },
            { year: 876, label: "Gwalior inscription", detail: md`A dated temple inscription in India with a round zero.` },
            { year: 1145, label: "Algebra in Latin", detail: md`The English scholar Robert of Chester, working in Spain, translates al-Khwarizmi's algebra.` },
            { year: 1202, label: "Fibonacci's Liber Abaci", detail: md`Hindu-Arabic numerals pitched to Italian merchants.` },
            { year: 1591, label: "Viète uses letters", detail: md`Letters for unknowns and for given quantities.` },
            { year: 1637, label: "Descartes's notation", detail: md`$x$, $y$ for unknowns and modern powers like $x^2$.` },
          ],
          caption: "Dates before 1000 CE are approximate or as usually cited. The order matters more than the exact years.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Abbasid Baghdad and the House of Wisdom?",
          md: md`In **750 CE** the **Abbasid** dynasty took the caliphate from the Umayyads and in 762 founded **Baghdad** on the Tigris as its capital. Within decades it was one of the largest and richest cities in the world, at a crossroads of trade from India, Persia, Byzantium and Africa. Caliphs, above all **al-Ma'mun** (ruled 813 to 833), sponsored the **translation movement**: Greek, Persian and Indian works on medicine, astronomy and mathematics were put into Arabic. The **Bayt al-Hikma** (House of Wisdom) was the library and scholarly centre linked to this; historians debate how large and formal an institution it was. It matters here because Indian numerals and Greek geometry met in the same city, and al-Khwarizmi worked there. (Module 14 tells the full story of the Abbasids.)`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was al-Khwarizmi?",
          md: md`**Muhammad ibn Musa al-Khwarizmi** (about 780 to about 850) came from **Khwarazm**, a region south of the Aral Sea (in today's Uzbekistan and Turkmenistan), and worked in Baghdad under al-Ma'mun. He wrote on astronomy and geography, and two books that changed mathematics. One explained **calculation with the Indian numerals**; its Arabic original is lost, but a Latin version beginning "Dixit Algorizmi" ("al-Khwarizmi said") turned his name into the word **algorithm**. The other, *al-Kitab al-mukhtasar fi hisab al-jabr wa'l-muqabala* (about 820), gave us the word **algebra**. He matters because he turned solving equations into a general method anyone could follow.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: algebra, the balance

| | |
|---|---|
| **Statement to memorise** | "Algebra is the art of the balance: name the unknown, write the condition as two equal sides, and do the same thing to both sides until the unknown stands alone." |
| **The two words** | **Al-jabr** (الجبر, "restoring", the same root as setting a broken bone) means moving a subtracted quantity to the other side so all terms are positive: $x^2 = 40x - 4x^2$ becomes $5x^2 = 40x$. **Al-muqabala** (المقابلة, "balancing") means cancelling equal amounts on both sides: $x^2 + 5 = 40x + 4$ becomes $x^2 + 1 = 40x$. |
| **How he wrote** | Entirely in **words**, with no symbols: "a square and ten roots equal thirty-nine dirhams". Letters for unknowns came 800 years later (Viète 1591, Descartes 1637). |
| **Why it holds** | Equal things stay equal when you add, subtract, multiply or divide both by the same amount (not dividing by zero). Every step is reversible, so the answer satisfies the original condition. |
| **Evidence strength** | **Solid** for the attribution of the method and the words. Al-Khwarizmi built on earlier Babylonian, Greek and Indian work; what was new was a systematic, general treatment of equation types. |
| **Limits** | Algebra solves the model you wrote. If the condition is wrong (a missing cost, a wrong rate), the answer is precisely wrong. |
| **Non-example** | Plugging numbers into a formula someone gave you is arithmetic, not algebra: no unknown was named and no balance was built. |
| **Say it well** | "Algebra comes from al-jabr, restoring: al-Khwarizmi's idea in Baghdad that any problem can be written as a balance and solved step by step." |

His most famous example: **a square and ten roots equal thirty-nine**, $x^2 + 10x = 39$. He completed the square geometrically. Draw a square of side $x$; attach two strips of $x$ by 5 (that is the $10x$); the missing corner is $5\times5 = 25$. Add 25 to both sides:`,
        },
        { kind: "equation", formula: "pl17-completing-square" },
        {
          kind: "md",
          md: md`$(x+5)^2 = 39 + 25 = 64$, so $x + 5 = 8$ and $x = 3$. Check: $9 + 30 = 39$. (The other solution, $x = -13$, was not accepted: for al-Khwarizmi, quantities were lengths and areas, so they had to be positive.)`,
        },
        {
          kind: "explain",
          prompt: "Why does adding 25 to both sides of x² + 10x = 39 solve the problem, and what does the 25 represent in al-Khwarizmi's picture?",
          answer: "The left side, a square of side x plus two strips of x by 5, is an L-shape that is a big square of side x + 5 with one corner missing. The missing corner is 5 by 5, so adding 25 completes the big square. Adding the same 25 to the right side keeps the balance, so (x + 5)² = 64, and a square of area 64 has side 8, giving x = 3.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Fibonacci?",
          md: md`**Leonardo of Pisa** (about 1170 to about 1250), later nicknamed **Fibonacci**, was the son of a merchant from Pisa, then a trading republic competing with Genoa and Venice across the Mediterranean. His father was posted as a customs official in **Bugia** (Béjaïa, in today's Algeria), and there the boy learned the Indian numerals from Arab teachers. In **1202** he published *Liber Abaci* ("Book of Calculation"), showing Italian merchants how to add, multiply, convert currencies and split profits with the new numerals. It matters because it was the main door through which the system entered European commerce. The famous rabbit sequence (1, 1, 2, 3, 5, 8...) is one exercise in the book; the sequence was known earlier in India.`,
        },
        {
          kind: "flow",
          title: "How the numerals travelled",
          steps: [
            { label: "India, by the 7th century", detail: "Nine digits plus zero in place value; Brahmagupta's rules (628)." },
            { label: "Baghdad, late 8th to 9th century", detail: "Indian astronomy translated; al-Khwarizmi explains reckoning with the Indian numerals." },
            { label: "Two branches", detail: "The east keeps forms that became ١٢٣ (called 'Hindi numerals' in Arabic); North Africa and al-Andalus develop the ghubar forms that became 123." },
            { label: "Europe, 12th to 13th century", detail: "Latin translations in Spain; Fibonacci's Liber Abaci (1202) for merchants." },
            { label: "Printing, 15th to 16th century", detail: "Printed arithmetic books make the numerals standard across Europe." },
          ],
          caption: "The names tell the story: Europeans say 'Arabic numerals'; Arabic speakers call ١٢٣ 'al-arqam al-hindiyya'. Historians say Hindu-Arabic.",
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Claims to check before you quote them",
          md: md`- **The Bakhshali manuscript** (found in 1881 near Peshawar, now at Oxford's Bodleian Library) uses a dot for zero. Radiocarbon dating announced in 2017 put some leaves as early as the third or fourth century CE, which would make it the oldest zero symbol in India; other scholars dispute how to read the dates. Say "possibly".
- **Florence, 1299**: the money-changers' guild is often said to have banned the new numerals in account books (they were easier to forge). Widely cited; check a scholarly source before giving details.
- **"x comes from the Arabic shay' (thing) via Spanish"** is a popular story with no solid evidence. Descartes's choice of $x$ has no agreed explanation. Call it a myth if it comes up.`,
        },
        { kind: "sources", refs: ["pl17-r1", "pl17-r2", "pl17-r3"] },
      ],
    },
    {
      layer: "applied",
      title: "Algebra on real problems",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Two cleaning contracts: where is the break-even?",
          given: md`Illustrative numbers. For a solar plant, contractor A offers panel cleaning for a fixed KWD 12,000 a year plus KWD 1,500 per cleaning cycle. Contractor B charges KWD 3,000 per cycle with no fixed fee. Above how many cycles a year is A cheaper?`,
          steps: [
            { md: md`**Name the unknown.** Let $n$ be the number of cleaning cycles a year.` },
            { md: md`**Write each side.** Cost A $= 12{,}000 + 1{,}500n$; cost B $= 3{,}000n$.` },
            { md: md`**Write the balance** (the break-even): $12{,}000 + 1{,}500n = 3{,}000n$.` },
            { md: md`**Al-muqabala:** subtract $1{,}500n$ from both sides: $12{,}000 = 1{,}500n$.` },
            { md: md`**Divide both sides by 1,500:** $n = 8$. Check: A $= 12{,}000 + 12{,}000 = 24{,}000$; B $= 24{,}000$.` },
          ],
          result: md`Below 8 cycles a year, B is cheaper; above 8, A is cheaper. The useful question is no longer "which is cheaper?" but "will we clean more or less than 8 times a year?", which is a question about dust, not about contractors.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: complete the square like al-Khwarizmi",
          given: md`Solve "a square and six roots equal forty": $x^2 + 6x = 40$, for the positive root.`,
          steps: [
            { md: md`Half the number of roots is 3; the missing corner is $3^2 = 9$.` },
            { md: md`Add the corner to both sides: $(x+3)^2 = 40 + 9$.`, hidden: true, check: { prompt: "What is (x + 3)² equal to?", answer: 49, tolerance: { abs: 0 } } },
            { md: md`Take the square root: $x + 3 = 7$.` },
            { md: md`So $x = 4$. Check: $16 + 24 = 40$.`, hidden: true, check: { prompt: "x =", answer: 4, tolerance: { abs: 0 } } },
          ],
          result: md`The routine is always the same: halve the roots, square it, add it to both sides, take the square root, subtract. That is what made al-Khwarizmi's book a method rather than a collection of tricks.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l01-p1",
            type: "numeric",
            prompt: md`A co-working space offers a membership of KWD 60 a month plus KWD 2 per day used, or a pay-as-you-go rate of KWD 8 per day. At how many days a month do the two cost the same?`,
            answer: 10,
            tolerance: { abs: 0 },
            unit: "days",
            explanation: md`$60 + 2d = 8d$, so $60 = 6d$ and $d = 10$. Above 10 days a month, the membership is cheaper.`,
            concepts: ["pl17.algebra"],
            difficulty: 1,
          },
        },
        {
          kind: "explain",
          prompt: "In the cleaning example, why is writing the break-even equation more useful than simply comparing the two prices at today's cleaning plan?",
          answer: "Comparing at one plan gives one answer that changes when the plan changes. The break-even equation gives the threshold (8 cycles) at which the answer flips, so the decision becomes a question about the real driver, how dusty the year will be. You can then argue about the driver with evidence instead of arguing about the contractors.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using it: in conversation and in decisions",
      blocks: [
        {
          kind: "md",
          md: md`### Algebra as a habit of mind

You will rarely complete a square at the ministry. But the habit behind algebra is useful every week:

| Step | What it means in a meeting |
|---|---|
| **Name the unknown** | "What exactly are we trying to find: a date, a price, a number of units?" |
| **Write the balance** | "What has to be equal for this to work? Revenue equals cost? Supply equals peak demand?" |
| **Restore and balance** | Move what you know to one side, cancel what is common to both options. |
| **Check** | Put the answer back into the original condition. |
| **Find the threshold** | Ask at what value the decision flips. That is often more useful than the answer itself. |

### Saying it well

- "The digits are Indian, the route ran through Baghdad, and Europe learned them from the Arabs: that is why both names, Arabic numerals and al-arqam al-hindiyya, are partly right."
- "Algebra is from al-jabr: al-Khwarizmi in Baghdad, around 820. And algorithm is his name, via Latin."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes and myths",
          md: md`- **"The Arabs invented our numbers."** The digits and zero come from **India**; scholars writing in Arabic, many of them Persian like al-Khwarizmi, explained, improved and transmitted them. Say "Hindu-Arabic".
- **"Zero was invented once."** The Babylonians had a placeholder, the Maya developed a zero independently in Central America during the first millennium CE, and India made it a number.
- **"Algebra means using letters."** Al-Khwarizmi used none. The method came first; the notation came centuries later.
- **"Fibonacci discovered the Fibonacci sequence."** It appears earlier in Indian work on poetic metre; his book made it famous in Europe.`,
        },
        {
          kind: "question",
          question: {
            id: "pl17-l01-p2",
            type: "short",
            prompt: md`A colleague at the ministry is choosing between two cars for a project fleet: model A costs KWD 7,000 and uses KWD 450 of fuel a year; model B costs KWD 9,000 and uses KWD 200 a year. He says "B is more expensive, so A". Write a short message (80 to 140 words) that names the unknown, writes the balance, solves it, and gives a recommendation that depends on how long the cars will be kept. Ignore discounting.`,
            rubric: [
              "Names the unknown clearly (the number of years kept, t).",
              "Writes the balance correctly: 7,000 + 450t = 9,000 + 200t.",
              "Solves it correctly: 250t = 2,000, so t = 8 years.",
              "States the decision rule: if kept more than 8 years, B is cheaper overall; if less, A.",
              "Asks or states how long fleet cars are actually kept, and notes simplifications (no discounting, fuel prices fixed).",
              "Polite, short and clear enough to send.",
            ],
            modelAnswer: md`"Quick check before we decide. Let t be the number of years we keep the cars. Total cost of A is 7,000 + 450t; of B, 9,000 + 200t. They are equal when 7,000 + 450t = 9,000 + 200t, so 250t = 2,000 and t = 8 years. So if the fleet keeps cars for more than 8 years, B is cheaper over its life despite the higher price; if we replace them sooner, A is cheaper. How long do we usually keep project vehicles? This ignores discounting and assumes fuel prices stay flat, so if it is close to 8 years I would call it a tie and decide on reliability."`,
            explanation: md`The answer is not "A" or "B" but a threshold (8 years), which turns the debate into a question of fact: how long do we keep the cars?`,
            concepts: ["pl17.algebra"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a teenager in your family why we write numbers with ten digits and a zero, and why that was such a big deal compared with Roman numerals.",
          keyPoints: [
            "In our system the position of a digit tells you its value: ones, tens, hundreds.",
            "Zero holds an empty place, so 205 and 25 are different.",
            "Because every position follows the same rule, a small multiplication table and a routine let you calculate anything on paper.",
            "Roman numerals are additive, so there is no routine; Romans calculated on counting boards.",
            "The system came from India, travelled through Baghdad (al-Khwarizmi) and reached Europe through North Africa and Fibonacci.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl17-l01-q1",
      type: "mcq",
      prompt: "What made the Hindu-Arabic numerals so much more powerful for calculation than Roman numerals?",
      options: [
        "The shapes of the digits are simpler to write",
        "Place value with a zero, so the same routine works in every column",
        "They use base 10 while Roman numerals use base 12",
        "They allow fractions while Roman numerals do not",
      ],
      answer: 1,
      explanation: md`The key is **place value** with a placeholder zero. Roman numerals are also essentially base 10 but additive, so there is no column routine.`,
      concepts: ["pl17.place-value", "pl17.zero"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl17-l01-q2",
      type: "order",
      prompt: "Put these in chronological order, oldest first.",
      items: [
        "Babylonian scribes use a placeholder sign in base 60",
        "Brahmagupta gives rules for calculating with zero",
        "Al-Khwarizmi writes his book on al-jabr in Baghdad",
        "Fibonacci publishes Liber Abaci",
        "Descartes uses x and y for unknowns",
      ],
      explanation: md`About 300 BCE, 628, about 820, 1202, 1637. India to Baghdad to Europe, then modern notation.`,
      concepts: ["pl17.numeral-transmission", "pl17.zero"],
      difficulty: 1,
    },
    {
      id: "pl17-l01-q3",
      type: "mcq",
      prompt: "What does al-jabr, the word that gave us 'algebra', mean in al-Khwarizmi's method?",
      options: [
        "Cancelling equal terms on both sides",
        "Restoring: moving a subtracted quantity to the other side so it becomes positive",
        "Using a letter for the unknown",
        "Dividing both sides by the coefficient",
      ],
      answer: 1,
      explanation: md`**Al-jabr** is restoring (moving subtracted terms across); **al-muqabala** is balancing (cancelling like terms). Letters came centuries later.`,
      concepts: ["pl17.algebra"],
      difficulty: 1,
    },
    {
      id: "pl17-l01-q4",
      type: "numeric",
      prompt: md`Solve $x^2 + 8x = 48$ for the positive root by completing the square.`,
      answer: 4,
      tolerance: { abs: 0 },
      explanation: md`Half of 8 is 4, square it: 16. $(x+4)^2 = 48 + 16 = 64$, so $x + 4 = 8$ and $x = 4$. Check: $16 + 32 = 48$.`,
      concepts: ["pl17.completing-square"],
      difficulty: 2,
    },
    {
      id: "pl17-l01-q5",
      type: "multi",
      prompt: "Which statements are accurate? (Select all that apply.)",
      options: [
        "The digits and zero were developed in India.",
        "Al-Khwarizmi wrote his equations with letters such as x.",
        "The word algorithm comes from al-Khwarizmi's name.",
        "Zero as a placeholder existed before zero as a number.",
        "Fibonacci invented the numerals 0 to 9.",
      ],
      answer: [0, 2, 3],
      explanation: md`Al-Khwarizmi wrote in words; Fibonacci popularised the numerals in Europe but did not invent them.`,
      concepts: ["pl17.numeral-transmission", "pl17.zero", "pl17.algebra"],
      difficulty: 2,
    },
    {
      id: "pl17-l01-q6",
      type: "decision",
      prompt: md`At a dinner someone says confidently: "The Arabs invented the numbers we use, that is why they are called Arabic numerals." What is the best reply?`,
      options: [
        { text: "Agree: that is why they have the name.", score: 0, feedback: "The name reflects how Europe received them, not where they were invented." },
        { text: "Say the digits and zero came from India; scholars in Baghdad, like al-Khwarizmi, explained and spread them, and Europe learned them from the Arab world, which is why Arabic speakers call ١٢٣ 'Hindi numerals'.", score: 1, feedback: "Accurate, generous to both traditions, and memorable." },
        { text: "Say the Arabs had nothing to do with it.", score: 0.2, feedback: "Overcorrects: the transmission and the algebra are real Arabic-language contributions." },
      ],
      explanation: md`The honest story credits India for the invention and the Arabic-speaking world for development and transmission.`,
      concepts: ["pl17.numeral-transmission"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl17-l01-f1", front: "Place value in one sentence", back: "A digit's value depends on its position: each place to the left is worth ten times more.", concepts: ["pl17.place-value"] },
    { id: "pl17-l01-f2", front: "Why are Roman numerals bad for calculation?", back: "They are additive (a symbol has the same value anywhere), so there is no column routine to run.", concepts: ["pl17.place-value"] },
    { id: "pl17-l01-f3", front: "Zero as placeholder versus zero as number: which came first?", back: "Placeholder first (Babylon, by about 300 BCE); zero as a number later (Brahmagupta, 628 CE).", concepts: ["pl17.zero"] },
    { id: "pl17-l01-f4", front: "Who first gave rules for zero as a number, and when?", back: "Brahmagupta, Indian astronomer, in 628 CE.", concepts: ["pl17.zero"] },
    { id: "pl17-l01-f5", front: "Al-Khwarizmi: where and when did he work?", back: "Abbasid Baghdad, under caliph al-Ma'mun, around 820.", concepts: ["pl17.numeral-transmission"] },
    { id: "pl17-l01-f6", front: "Al-jabr means...", back: "Restoring: moving a subtracted quantity to the other side of the equation.", concepts: ["pl17.algebra"] },
    { id: "pl17-l01-f7", front: "Al-muqabala means...", back: "Balancing: cancelling equal amounts from both sides.", concepts: ["pl17.algebra"] },
    { id: "pl17-l01-f8", front: md`Solve $x^2 + 10x = 39$ like al-Khwarizmi`, back: md`Add $5^2 = 25$: $(x+5)^2 = 64$, so $x = 3$.`, concepts: ["pl17.completing-square"] },
    { id: "pl17-l01-f9", front: "Fibonacci's role in the story of the numerals", back: "His Liber Abaci (1202) taught the Hindu-Arabic numerals to European merchants; he learned them in North Africa.", concepts: ["pl17.numeral-transmission"] },
    { id: "pl17-l01-f10", front: "When does algebra give a precisely wrong answer?", back: "When the condition you wrote is wrong (a missing cost or a wrong rate): it solves the model, not reality.", concepts: ["pl17.algebra"] },
    { id: "pl17-l01-f11", front: "At work: what is the algebra habit when comparing two offers?", back: "Name the unknown, write the break-even balance, solve, and ask which side of the threshold you are on.", concepts: ["pl17.algebra"] },
  ],
};

export default lesson;
