import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl24-l04",
  title: "The rule of law, rights and theories of justice",
  summary:
    "Magna Carta and what it really did; the rule of law in its thin and thick versions (Dicey, Fuller, Bingham); rights from the English Bill of Rights to the Universal Declaration; and three ways to think about a just distribution: Rawls's veil of ignorance, Nozick's entitlement theory and desert.",
  minutes: 35,
  takeaway:
    "The rule of law means power is bound by public rules applied equally; justice asks what those rules should be, and the veil of ignorance tests a rule by asking if you would accept it without knowing your place.",
  apply:
    "In your next discussion of a rule that creates winners and losers (a tariff change, an allocation of staff or budget, a hiring rule), ask: 'Would we choose this if we did not know which side we would be on?' Write down how the discussion changed.",
  objectives: [
    "You can say what Magna Carta (1215) did and did not do, and why it became a symbol.",
    "You can define the rule of law, distinguish thin and thick versions, and rule of law from rule by law.",
    "You can explain Rawls's veil of ignorance and difference principle, and apply them to a real choice.",
    "You can contrast Rawls with Nozick's entitlement theory and with desert, and state the strongest objection to each.",
  ],
  concepts: [
    { id: "pl24.magna-carta", name: "Magna Carta", description: "The charter King John of England was forced to grant his barons in 1215, limiting royal power; annulled within months but reissued, and later turned into a symbol of due process and government under law.", competency: "pl-society", related: ["pl24.rule-of-law"] },
    { id: "pl24.rule-of-law", name: "Rule of law", description: "Everyone, including the government, is bound by and entitled to the benefit of laws that are public, prospective, clear and applied equally by independent courts (Dicey 1885; Bingham 2010). Opposed to rule by arbitrary will.", competency: "pl-society", related: ["pl24.written-law", "pl24.magna-carta", "pl24.rights"] },
    { id: "pl24.rights", name: "Rights", description: "Justified claims that protect individuals: negative rights (freedom from interference) and positive rights (claims to something, such as education). Set out in documents from the 1689 Bill of Rights to the 1948 Universal Declaration.", competency: "pl-society", related: ["pl24.rule-of-law"] },
    { id: "pl24.veil-of-ignorance", name: "Veil of ignorance", description: "John Rawls (1971): choose principles of justice as if you did not know your place in society (class, talents, religion, sex). He argued you would choose equal liberties and the difference principle.", competency: "pl-society", related: ["pl24.entitlement-theory", "pl24.desert"] },
    { id: "pl24.entitlement-theory", name: "Entitlement theory", description: "Robert Nozick (1974): a distribution is just if it arose from just acquisition and just voluntary transfers, whatever pattern results; justice is historical, not a pattern.", competency: "pl-society", related: ["pl24.veil-of-ignorance", "pl24.desert"] },
    { id: "pl24.desert", name: "Desert", description: "The idea that people should get what they deserve, for example in proportion to effort or contribution (Aristotle's proportional justice); Rawls argued natural talents are morally arbitrary.", competency: "pl-society", related: ["pl24.veil-of-ignorance", "pl24.entitlement-theory"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Law above rulers, and rights",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`As a public official you exercise power over others: you evaluate bids, enforce contract terms, approve and refuse. The rule of law is the standard you are held to, and the one you can appeal to when someone senior asks for an exception. And every policy debate you will join, from electricity tariffs to who gets a promotion, is at bottom a debate about justice. Rawls, Nozick and the idea of desert give you three clear lenses, and the veil of ignorance is one of the most useful questions you can ask in a meeting.`,
        },
        {
          kind: "timeline",
          title: "Law above rulers: anchor dates",
          events: [
            { year: 1215, label: "Magna Carta", detail: md`King John concedes limits to his barons at Runnymede.` },
            { year: 1628, label: "Petition of Right", detail: md`Parliament, led by Edward Coke, invokes Magna Carta against Charles I.` },
            { year: 1689, label: "English Bill of Rights", detail: md`After the 1688 revolution: limits on the Crown, rights of Parliament.` },
            { year: 1789, label: "French Declaration of the Rights of Man" },
            { year: 1885, label: "Dicey popularises 'rule of law'" },
            { year: 1948, label: "Universal Declaration of Human Rights" },
            { year: 1962, label: "Kuwait's constitution", detail: md`Includes a chapter of public rights and duties.` },
            { year: 1971, label: "Rawls, A Theory of Justice" },
            { year: 1974, label: "Nozick, Anarchy, State, and Utopia" },
            { year: 2010, label: "Bingham, The Rule of Law" },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Magna Carta?",
          md: md`In the early 1200s **King John** of England had lost Normandy, his family's homeland in France (1204), and then a major battle at Bouvines (1214). To pay for his wars he squeezed his great landowners, the **barons**, with heavy charges and seized property at will. In 1215 rebel barons took London. On 15 June 1215, at **Runnymede**, a meadow by the River Thames, John agreed to a charter of about 63 clauses: the **Magna Carta** ("Great Charter"). Within weeks both sides broke it, and in August **Pope Innocent III**, John's overlord at the time, annulled it. Civil war followed. After John died in 1216, the government of his young son **Henry III** reissued it in 1216, 1217 and 1225, and the 1225 version became part of English statute law.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Magna Carta, the myth and the reality

| | |
|---|---|
| **Statement to memorise** | "Magna Carta (1215) was a peace deal between a king and his barons that put the king under the law; later generations turned it into the symbol of due process." |
| **Key clauses** | **Clause 39**: no free man may be arrested, imprisoned, stripped of property or exiled except by the lawful judgement of his equals or by the law of the land. **Clause 40**: "To no one will we sell, to no one deny or delay right or justice." |
| **What it really did** | Protected mainly the privileges of barons and the Church; "free men" were a minority, since most English people were unfree peasants. Most clauses dealt with feudal dues, forests and fish weirs. |
| **Myths** | It did not create democracy, Parliament or trial by jury, and in its 1215 form it lasted about ten weeks. |
| **Why it mattered anyway** | It set down in writing that the king was bound by law. In the 1600s the judge **Sir Edward Coke** (1552 to 1634), Chief Justice under King James I, used it against the Stuart kings James I and Charles I, who claimed a divine right to rule above the law, and English colonists in America carried it into their constitutions; "due process of law" in the United States Constitution descends from clause 39. Three clauses are still on the books in England (in the 1297 version). |
| **Say it well** | "Magna Carta was a failed peace treaty that became the most successful legal symbol in history: the idea that even the king is under the law." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Dicey, Fuller and Bingham?",
          md: md`**A. V. Dicey** (1835 to 1922) was an Oxford law professor whose book **Introduction to the Study of the Law of the Constitution** (1885) made "the rule of law" a standard phrase: no one punished except for a breach of law proven in the ordinary courts, everyone equal before the law, officials included. **Lon Fuller** (1902 to 1978), a Harvard law professor, wrote **The Morality of Law** (1964), listing eight ways a ruler can fail to make real law. **Tom Bingham** (1933 to 2010) was one of Britain's most senior judges in the late 20th and early 21st century (Lord Chief Justice, then Senior Law Lord); his short book **The Rule of Law** (2010), written after he retired, is the clearest modern account.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the rule of law

| | |
|---|---|
| **Statement to memorise** | Bingham's core: all persons and authorities, public or private, should be bound by and entitled to the benefit of laws publicly made, taking effect generally in the future, and publicly administered in the courts. |
| **Thin version** | A formal test: laws must be **general, public, prospective** (not retroactive), **clear, consistent, possible to obey, stable**, and officials must actually follow them (Fuller's eight). Hammurabi's stele was a first step on publicity (lesson 1). |
| **Thick version** | Adds substance: protection of fundamental rights, independent courts, access to justice at reasonable cost, and (for some writers) democracy. Bingham's eight principles include human rights and the state's compliance with international law. |
| **Rule of law vs rule by law** | **Rule by law** uses law as a tool of power while the rulers stay above it. **Rule of law** binds the rulers too. A state can have many laws and little rule of law. |
| **Your world** | A tender evaluation follows published criteria, applied to every bidder in the same way, and a losing bidder can challenge it. An evaluation changed after bids are opened to favour one bidder is rule by whim, even if every step was signed. |
| **Islamic parallel** | The classical ideal that the ruler is bound by the sharia, and that judges should rule even against the powerful, expresses a similar idea; Ibn Khaldun has a chapter titled "injustice brings about the ruin of civilisation". |
| **Say it well** | "The rule of law is not having many laws; it is that the people who make the laws are bound by them too." |`,
        },
        {
          kind: "explain",
          prompt: "A state passes a new law that makes an act committed last year a crime and punishes people for it. Every step followed the official procedure. Why does this still violate the rule of law, even in its thin version?",
          answer: md`Because the rule of law requires laws to be prospective: people must be able to know the rule before they act. A retroactive law cannot guide conduct; it only punishes. Following procedure is rule by law; the rule of law asks whether the law itself has the qualities (public, prospective, clear, equally applied) that let people plan their lives and hold power to account.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the Universal Declaration of Human Rights?",
          md: md`After the Second World War (1939 to 1945), with its genocide and tens of millions of dead, the new **United Nations** set up a Commission on Human Rights chaired by **Eleanor Roosevelt**, widow of the American president. Its drafters included the Lebanese philosopher and diplomat **Charles Malik**, the French jurist René Cassin and the Chinese diplomat Peng-chun Chang. On 10 December 1948 the UN General Assembly adopted the **Universal Declaration of Human Rights** in Paris: 48 states in favour, none against, 8 abstentions (including the Soviet bloc, South Africa and Saudi Arabia). It is a declaration, not a treaty, but later treaties (1966) made many of its rights binding on states that ratified them. In 1990 the Organisation of Islamic Cooperation adopted the **Cairo Declaration on Human Rights in Islam**, which sets out rights within the framework of the sharia; how the two documents relate is debated.`,
        },
        {
          kind: "md",
          md: md`### Rights in one table

| Type | Meaning | Examples |
|---|---|---|
| **Negative rights** | Freedom from interference | Not to be arrested without legal process, freedom of belief, property |
| **Positive rights** | A claim to receive something | Education, health care, a fair trial with legal aid |
| **Where written** | English Bill of Rights (1689), French Declaration (1789), US Bill of Rights (1791), UDHR (1948), national constitutions | Kuwait's 1962 constitution has a chapter of public rights and duties, including equality before the law |

Rights and the rule of law support each other: rights are only real if independent courts enforce them, and the rule of law in its thick sense includes protecting rights.`,
        },
        { kind: "sources", refs: ["pl24-r6", "pl24-r7", "pl24-r8"] },
      ],
    },
    {
      layer: "applied",
      title: "Three theories of justice",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who were John Rawls and Robert Nozick?",
          md: md`**John Rawls** (1921 to 2002) was an American philosopher at Harvard who had served as a soldier in the Pacific in the Second World War. In the 1950s and 1960s, as the United States debated civil rights and the welfare state, he worked for twenty years on one book, **A Theory of Justice** (1971), which revived political philosophy. **Robert Nozick** (1938 to 2002), his younger Harvard colleague, answered three years later with **Anarchy, State, and Utopia** (1974), a defence of individual liberty and a minimal state. Their exchange, the most famous in modern political philosophy, maps onto a real political divide: how much should the state redistribute?`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Rawls's veil of ignorance

| | |
|---|---|
| **Statement to memorise** | "Choose the rules of society as if you did not know who you would be in it: rich or poor, talented or not, of which religion, sex or family." |
| **The device** | The **original position**: imagine free, rational people choosing principles behind a **veil of ignorance**. Because no one can tailor the rules to their own advantage, what they choose is fair. |
| **What Rawls says they would choose** | (1) **Equal basic liberties** for all (speech, conscience, the vote, the person). (2) Social and economic inequalities are allowed only if they are attached to positions open to all under **fair equality of opportunity**, and if they benefit the **least advantaged** members of society: the **difference principle**. |
| **Why** | Facing a one-time choice with your whole life at stake and no idea of the odds, Rawls argued you would protect yourself against the worst outcome (**maximin**: maximise the minimum). |
| **Strongest objection** | The economist **John Harsanyi** (later a Nobel laureate) argued that rational choosers behind the veil would maximise **average** welfare, not the minimum, which leads to utilitarianism (see pl10). Others ask whether people are really so averse to risk. |
| **Your world** | Designing an electricity tariff: would you accept this structure if you did not know whether you would be a large villa owner, a family in a small flat, or a factory? |
| **Say it well** | "Rawls's test is simple: would you accept this rule if you did not know which side of it you would be on?" |`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Behind the veil: which society do you choose?",
          given: md`Three societies, each with four equal-sized groups. Incomes (illustrative units per person per year): **A**: 10, 20, 30, 140. **B**: 25, 30, 35, 50. **C**: 20, 40, 60, 84. You do not know which group you will be in. Compare Rawls's maximin rule with Harsanyi's average rule.`,
          steps: [
            { md: md`**Averages:** A: $(10+20+30+140)/4 = 50$. B: $(25+30+35+50)/4 = 35$.` },
            { md: md`C: $(20+40+60+84)/4 = 51$. Harsanyi's average rule picks **C**.`, hidden: true, check: { prompt: "Average income in society C", answer: 51, tolerance: { abs: 0.01 } } },
            { md: md`**Minimums:** A: 10. C: 20.` },
            { md: md`B: 25, the highest minimum. Rawls's maximin rule picks **B**.`, hidden: true, check: { prompt: "The highest minimum income among A, B and C", answer: 25, tolerance: { abs: 0.01 } } },
            { md: md`**Difference principle check:** B is not equal, but its inequality is acceptable to Rawls only if it makes the worst-off better off than an equal alternative would; here a perfectly equal society with the same total (35 each) would put everyone above 25, so Rawls would also ask why B's inequality is needed (for example, as incentives that raise total output).` },
          ],
          result: md`The two rules disagree: average welfare favours C, protecting the worst-off favours B. That disagreement is the Rawls versus Harsanyi debate in four numbers. In policy terms: do you judge a reform by its effect on the average household or on the poorest one?`,
        },
        {
          kind: "explain",
          prompt: "Why does Rawls think people behind the veil would protect the worst-off rather than gamble on being rich?",
          answer: md`Because the stakes are a whole life, the choice is made once, and behind the veil you have no reliable odds of where you will end up. In that situation Rawls argued it is rational to make the worst outcome as good as possible (maximin), since you could end up in it and could not undo the choice. Critics answer that with equal chances of being anyone, maximising the average is the rational choice.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: Nozick's entitlement theory, and desert

| | |
|---|---|
| **Nozick in one line** | "Whatever arises from a just situation by just steps is itself just." A distribution is just if holdings were **justly acquired**, **justly transferred** by voluntary exchange or gift, or **rectified** after past injustice. |
| **Historical, not patterned** | Rawls judges the **pattern** (who ends up with what). Nozick judges the **history** (how they got it). |
| **The Wilt Chamberlain argument** | Start with any distribution you think just. A million fans each freely pay 25 cents to watch **Wilt Chamberlain**, a famous American basketball star of the 1960s and 1970s, play. He ends up with USD 250,000 more than anyone else. Every step was voluntary, so how can the result be unjust? Nozick concluded that "liberty upsets patterns": keeping any pattern requires constant interference. He also argued that taxing earnings to redistribute is "on a par with forced labour". |
| **Strongest objection** | Almost no real holdings trace back to clean acquisition: conquest, theft and colonial seizure are everywhere in history, so the rectification principle would demand enormous redistribution. Critics also say voluntary exchanges can still produce domination. |
| **Desert** | The oldest intuition: people should get what they **deserve**. **Aristotle** (Greek philosopher, 4th century BCE) defined distributive justice as **proportional**: equal shares to equals, unequal to unequals, according to merit, while noting that people disagree about what counts as merit. Most people's everyday sense of fairness is strongly desert-based: effort and contribution should be rewarded. |
| **Rawls on desert** | Rawls argued that natural talents and the family you are born into are **morally arbitrary**: you did not earn them, so they cannot ground desert at the deepest level, though institutions may still reward effort for good reasons. Critics answer that this leaves no room for responsibility. |
| **Say it well** | "Rawls asks who ends up worst off, Nozick asks how people got what they have, and desert asks whether they earned it: most real arguments about fairness mix all three." |`,
        },
        {
          kind: "matrix",
          title: "Three theories (and one more) on two axes",
          xAxis: ["Judges the end pattern", "Judges the history or process"],
          yAxis: ["Merit does not decide shares", "Merit decides shares"],
          cells: [
            { label: "Proportional desert (Aristotle)", detail: "Shares should match merit or contribution." },
            { label: "Fair contest (meritocracy)", detail: "If the competition was fair, the winners deserve their prizes." },
            { label: "Rawls's difference principle", detail: "Inequalities are justified only if they help the worst-off; talents are morally arbitrary." },
            { label: "Nozick's entitlement theory", detail: "Just acquisition plus voluntary transfer; no pattern required, and no merit test." },
          ],
          caption: "A simplification for remembering, not a full map: each thinker has more nuance than one cell.",
        },
        {
          kind: "explain",
          prompt: "Nozick's Wilt Chamberlain example starts from a distribution you choose and ends with inequality. What is the argument trying to show, and what is the strongest reply?",
          answer: md`It tries to show that any pattern of distribution can only be kept by repeatedly overriding people's free choices, because voluntary exchanges will always disturb it; so justice must be about the process, not the pattern. The strongest reply is that real holdings rarely have clean histories (conquest, theft, inherited advantage), so the process test, applied honestly, would itself demand large corrections, and that voluntary exchanges among unequal parties can still produce unfair power.`,
        },
        { kind: "sources", refs: ["pl24-r9", "pl24-r10"] },
      ],
    },
    {
      layer: "field",
      title: "Using justice arguments well",
      blocks: [
        {
          kind: "callout",
          tone: "tip",
          title: "Three questions for any fairness debate",
          md: md`1. **Veil (Rawls):** "Would we accept this if we did not know which side we would be on?"
2. **History (Nozick):** "How did people get what they have now, and was that process fair?"
3. **Desert:** "What have people earned by their effort or contribution, and what is just luck?"

Naming which question each person is asking often dissolves half the disagreement: people are usually answering different questions.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"Rawls wanted equality."** He allowed inequality if it helps the worst-off; his principle is not strict equality.
- **"Nozick did not care about injustice."** His theory includes rectification of past injustice; he admitted this could justify large transfers.
- **"The rule of law means obeying every law."** It is a standard laws and rulers must meet, not just a duty to obey.
- **"Magna Carta gave rights to everyone."** It protected free men, a minority, and mostly barons.`,
        },
        {
          kind: "xref",
          to: "pl10.utilitarianism",
          note: "Harsanyi's average-welfare answer is utilitarianism, covered with the trolley problem in pl10 lesson 4.",
        },
        {
          kind: "xref",
          to: "pl10.asabiyyah",
          note: "Ibn Khaldun's theory of how states rise and decline, including his view that injustice ruins civilisation, is in pl10 lesson 3.",
        },
        {
          kind: "question",
          question: {
            id: "pl24-l04-p1",
            type: "short",
            prompt: md`Your ministry is discussing a reform of a heavily subsidised electricity tariff. One colleague says: "Raise prices for everyone equally, that is fair." Another says: "Big consumers earned their villas; do not punish them." Write a short intervention (about 120 to 170 words) that uses the veil of ignorance, mentions desert or entitlement, and proposes a test the committee can apply. Use illustrative examples only.`,
            rubric: [
              "Applies the veil of ignorance correctly: judge the reform without knowing which household you would be.",
              "Mentions the effect on the least advantaged households (Rawls's difference principle) or contrasts it with average effects.",
              "Engages respectfully with the desert or entitlement view rather than dismissing it.",
              "Proposes a concrete, checkable test (for example the bill impact on the lowest-consuming or lowest-income households, or a protected first block).",
              "Is neutral and practical, about 120 to 170 words, with no invented statistics.",
            ],
            modelAnswer: md`"Both points matter, so let me suggest a test. Imagine we must agree on the new tariff without knowing which household we will be: a large villa, a family in a small apartment, or a pensioner. That is the philosopher John Rawls's 'veil of ignorance'. Behind it, I think we would want to check first how the reform hits the households with the least room in their budgets, not only the average bill. My colleague is right that people who worked for larger homes should not be singled out arbitrarily; a rule that applies by consumption, not by who someone is, respects that. So I propose we test each option on three numbers: the monthly bill change for a low-consumption household, for a typical household, and for a high-consumption one, and that we consider a protected first block of consumption. If an option fails the first test, we should be able to explain why the gain elsewhere justifies it."`,
            explanation: md`The strong answer uses the veil as a practical test, respects the opposing intuition and ends with a measurable criterion.`,
            concepts: ["pl24.veil-of-ignorance", "pl24.desert", "pl24.entitlement-theory"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, what the 'veil of ignorance' is, why Rawls thought it leads to protecting the worst-off, and one serious objection.",
          keyPoints: [
            "Imagine choosing society's rules without knowing who you will be in it (rich or poor, talented or not).",
            "Because you cannot favour yourself, the rules you choose should be fair.",
            "Rawls argued you would secure equal basic liberties and allow inequality only if it helps the worst-off (the difference principle).",
            "His reason: with your whole life at stake and no odds, you would make the worst case as good as possible (maximin).",
            "Objection: Harsanyi argued rational people would maximise the average instead; others say it ignores desert.",
          ],
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting",
          md: md`- Bingham's definition is quoted here in close paraphrase; check the exact wording in chapter 1 of The Rule of Law before quoting it in writing.
- Magna Carta clause numbers follow the 1215 text; in the 1225 and 1297 versions, clauses 39 and 40 are combined as clause 29.
- The article of Kuwait's constitution on equality before the law is commonly cited as Article 29; check the official text.
- The UDHR vote (48 for, 0 against, 8 abstentions) is as usually reported by the United Nations.`,
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl24-l04-q1",
      type: "multi",
      prompt: "Which statements about Magna Carta (1215) are accurate? (Select all that apply.)",
      options: [
        "It was forced on King John by rebel barons.",
        "It created the English Parliament and trial by jury.",
        "Pope Innocent III annulled it within months.",
        "It was reissued, and the 1225 version became statute law.",
        "It protected all English people equally.",
      ],
      answer: [0, 2, 3],
      explanation: md`It did not create Parliament or the jury, and it protected free men, a minority, above all the barons and the Church.`,
      concepts: ["pl24.magna-carta"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl24-l04-q2",
      type: "mcq",
      prompt: "What is the difference between 'rule of law' and 'rule by law'?",
      options: [
        "There is none; they are synonyms.",
        "Rule of law binds the rulers too; rule by law uses law as a tool while rulers stay above it.",
        "Rule by law requires courts; rule of law does not.",
        "Rule of law applies only to criminal law.",
      ],
      answer: 1,
      explanation: md`A state can have many laws and still use them arbitrarily; the rule of law requires the lawmakers to be bound as well.`,
      concepts: ["pl24.rule-of-law"],
      difficulty: 1,
    },
    {
      id: "pl24-l04-q3",
      type: "multi",
      prompt: "Which are requirements of the 'thin' (formal) rule of law, as in Fuller's list? (Select all that apply.)",
      options: [
        "Laws are public",
        "Laws are prospective, not retroactive",
        "Laws protect a full list of social and economic rights",
        "Laws are clear and possible to obey",
        "The country is a democracy",
      ],
      answer: [0, 1, 3],
      explanation: md`Rights and democracy belong to thick conceptions. The thin version is about the form of law: general, public, prospective, clear, consistent, possible, stable, and followed by officials.`,
      concepts: ["pl24.rule-of-law"],
      difficulty: 2,
    },
    {
      id: "pl24-l04-q4",
      type: "mcq",
      prompt: "Under Rawls's difference principle, when are economic inequalities just?",
      options: [
        "Never; everyone must have equal income.",
        "When they result from voluntary exchanges.",
        "When they benefit the least advantaged and are attached to positions open to all under fair equality of opportunity.",
        "When they reward the hardest workers.",
      ],
      answer: 2,
      explanation: md`Rawls allows inequality, but only if it improves the position of the worst-off, with fair equality of opportunity. Option 2 is Nozick; option 4 is desert.`,
      concepts: ["pl24.veil-of-ignorance"],
      difficulty: 2,
    },
    {
      id: "pl24-l04-q5",
      type: "mcq",
      prompt: "'If a distribution arose from just acquisition and voluntary transfers, it is just, whatever the pattern.' Whose view is this?",
      options: ["John Rawls", "Robert Nozick", "Aristotle", "John Harsanyi"],
      answer: 1,
      explanation: md`Nozick's entitlement theory is historical, not patterned.`,
      concepts: ["pl24.entitlement-theory"],
      difficulty: 1,
    },
    {
      id: "pl24-l04-q6",
      type: "numeric",
      prompt: md`Behind the veil, you can choose between society X with group incomes 15, 30, 45, 110 and society Y with 22, 28, 34, 40 (four equal groups). What is the minimum income in the society Rawls's maximin rule would choose?`,
      answer: 22,
      tolerance: { abs: 0.01 },
      explanation: md`Minimums: X = 15, Y = 22. Maximin picks the higher minimum, Y, with 22. (The average rule would pick X: mean 50 against 31.)`,
      concepts: ["pl24.veil-of-ignorance"],
      difficulty: 2,
    },
    {
      id: "pl24-l04-q7",
      type: "mcq",
      prompt: "What is the strongest common objection to Nozick's entitlement theory?",
      options: [
        "It ignores individual liberty.",
        "Real holdings rarely have clean histories, so rectification of past injustice would demand huge redistribution.",
        "It requires strict equality.",
        "It depends on the veil of ignorance.",
      ],
      answer: 1,
      explanation: md`Conquest, theft and seizure run through history; applied honestly, the rectification principle undermines the case against redistribution.`,
      concepts: ["pl24.entitlement-theory"],
      difficulty: 3,
    },
  ],
  flashcards: [
    { id: "pl24-l04-f1", front: "Magna Carta: who, when, where?", back: "King John and his rebel barons, 15 June 1215, at Runnymede on the Thames.", concepts: ["pl24.magna-carta"] },
    { id: "pl24-l04-f2", front: "Why did Magna Carta become famous despite failing in 1215?", back: "It put in writing that the king is bound by law; Coke and American colonists later revived it as the symbol of due process.", concepts: ["pl24.magna-carta"] },
    { id: "pl24-l04-f3", front: "Myth check: did Magna Carta create Parliament or trial by jury?", back: "No. It mainly protected barons' and the Church's privileges.", concepts: ["pl24.magna-carta"] },
    { id: "pl24-l04-f4", front: "The rule of law in one sentence (Bingham)", back: "Everyone, including the government, is bound by and benefits from laws publicly made, generally prospective and applied by the courts.", concepts: ["pl24.rule-of-law"] },
    { id: "pl24-l04-f5", front: "Rule of law vs rule by law", back: "Rule of law binds the rulers too; rule by law uses law as a tool of power while rulers stay above it.", concepts: ["pl24.rule-of-law"] },
    { id: "pl24-l04-f6", front: "Why does a retroactive criminal law violate the rule of law?", back: "People cannot know a rule before they act, so it cannot guide conduct; it only punishes.", concepts: ["pl24.rule-of-law"] },
    { id: "pl24-l04-f7", front: "Negative vs positive rights", back: "Negative: freedom from interference (no arbitrary arrest). Positive: a claim to receive something (education).", concepts: ["pl24.rights"] },
    { id: "pl24-l04-f8", front: "Rawls's veil of ignorance: the question it asks", back: "Would you accept these rules if you did not know your place in society?", concepts: ["pl24.veil-of-ignorance"] },
    { id: "pl24-l04-f9", front: "Rawls's difference principle", back: "Inequalities are just only if they benefit the least advantaged (with fair equality of opportunity).", concepts: ["pl24.veil-of-ignorance"] },
    { id: "pl24-l04-f10", front: "Harsanyi's objection to Rawls", back: "Rational choosers behind the veil would maximise average welfare, not the minimum (utilitarianism).", concepts: ["pl24.veil-of-ignorance"] },
    { id: "pl24-l04-f11", front: "Nozick's Wilt Chamberlain argument shows what?", back: "Voluntary exchanges upset any pattern, so keeping a pattern needs constant interference: 'liberty upsets patterns'.", concepts: ["pl24.entitlement-theory"] },
    { id: "pl24-l04-f12", front: "In a tariff reform meeting at the ministry, how do you apply the veil of ignorance?", back: "Ask whether you would accept the tariff not knowing which household you would be; check the bill impact on the least advantaged.", concepts: ["pl24.veil-of-ignorance"] },
  ],
};

export default lesson;
