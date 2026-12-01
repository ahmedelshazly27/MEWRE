import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl19-l02",
  title: "The social contract: Hobbes, Locke and Rousseau",
  summary:
    "Why should anyone obey a government? Three answers built on an imagined agreement: Hobbes's Leviathan, which trades liberty for security; Locke's government by consent, which protects natural rights and may be resisted; and Rousseau's general will, which makes the people sovereign. With the strongest objections and a careful look at the 'rentier bargain' debated for Gulf states.",
  minutes: 30,
  takeaway:
    "Social contract thinkers justify government as an agreement among people: Hobbes for security, Locke for protecting rights with consent, Rousseau for self-rule by the general will.",
  apply:
    "This week, when someone complains about a government service (electricity, housing, permits), ask yourself which contract they are assuming: Hobbes (keep order), Locke (protect my rights and property) or Rousseau (we decide together). Note which one fits their complaint best.",
  objectives: [
    "You can explain the state of nature and the social contract, and why it is a thought experiment rather than history.",
    "You can contrast Hobbes, Locke and Rousseau on why we obey, what we give up, and when obedience ends.",
    "You can state the main objections to contract theory, starting with Hume's.",
    "You can discuss the rentier-state idea for Gulf economies as a debated theory, neutrally.",
  ],
  concepts: [
    { id: "pl19.social-contract", name: "Social contract", description: "The idea that political authority is justified by an agreement, real or hypothetical, among people who would otherwise live in a 'state of nature' without government.", competency: "pl-society", related: ["pl19.hobbes-leviathan", "pl19.locke-consent", "pl19.rousseau-general-will"] },
    { id: "pl19.hobbes-leviathan", name: "Hobbes's Leviathan", description: "Hobbes (1651): without a common power, life is a war of all against all, 'solitary, poor, nasty, brutish, and short'; rational people therefore authorise an almost unlimited sovereign in exchange for security.", competency: "pl-society", related: ["pl19.social-contract", "pl19.weber-state"] },
    { id: "pl19.locke-consent", name: "Locke's government by consent", description: "Locke (1689): people have natural rights to life, liberty and property; they consent to government only to protect them, and may resist a government that violates that trust.", competency: "pl-society", related: ["pl19.social-contract", "pl19.separation-of-powers"] },
    { id: "pl19.rousseau-general-will", name: "Rousseau's general will", description: "Rousseau (1762): legitimate laws express the general will, what the citizens as a body want for the common good, which differs from the sum of private interests (the will of all).", competency: "pl-society", related: ["pl19.social-contract", "pl19.democracy-forms"] },
    { id: "pl19.contract-critiques", name: "Objections to the social contract", description: "Nobody actually signed (Hume, 1748); consent by staying is weak when leaving is costly; and early versions left out women, the poor and colonised peoples. Defenders reply that the contract is a test of legitimacy, not a historical claim.", competency: "pl-society", related: ["pl19.social-contract"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three contracts",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Whenever people argue about subsidies, taxes, citizenship benefits, or whether the government "owes" them a job, electricity or housing, they are arguing about a social contract, usually without saying so. As someone who works on public electricity, you sit right on one of those implicit bargains. These three thinkers give you a clean way to see what each side assumes the state is for.`,
        },
        {
          kind: "timeline",
          title: "Civil war, revolution and the contract",
          events: [
            { year: 1642, label: "English Civil War begins", detail: "King against Parliament; it ends with the king's execution in 1649." },
            { year: 1651, label: "Hobbes publishes Leviathan" },
            { year: 1688, label: "Glorious Revolution in England", detail: "James II is replaced by William and Mary; Parliament's power grows." },
            { year: 1689, label: "Locke's Two Treatises of Government", detail: "Published anonymously (the title page says 1690)." },
            { year: 1762, label: "Rousseau's The Social Contract" },
            { year: 1776, label: "American Declaration of Independence", detail: "Echoes Locke: rights, consent, a right to change government." },
            { year: 1789, label: "French Revolution begins", detail: "Revolutionaries cite Rousseau's sovereignty of the people." },
          ],
        },
        {
          kind: "md",
          md: md`### The shared move: imagine no state at all

All three thinkers start from a **state of nature**: people living without any government, police or courts. They ask what life would be like, and what rational people would agree to in order to leave it. The agreement is the **social contract**, and the kind of government it justifies depends on how bad you think the state of nature is.

This is a **thought experiment**, not a history of how states began. Real states mostly began in conquest, kinship and religion (Ibn Khaldun's account is closer to the historical record). The question the contract answers is different: not "where did government come from?" but "**when is government justified, and when is it not?**"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Thomas Hobbes? The English Civil War",
          md: md`**Thomas Hobbes** (1588 to 1679) was an English philosopher and tutor to an aristocratic family. He was born in the year the Spanish Armada threatened England and later wrote that his mother gave birth to twins, himself and fear. From **1642 to 1651** England was torn by the **English Civil War**, a struggle between King Charles I and Parliament over taxes, religion and who held final authority. Perhaps 200,000 people in England died from fighting and disease (estimates vary), and in 1649 the king was tried and beheaded. Hobbes, who had fled to Paris in 1640, published **Leviathan** in 1651. Why it matters: his whole theory is a reaction to watching a society dissolve when nobody holds undisputed power.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Hobbes's Leviathan, security first

| | |
|---|---|
| **Statement** | "Without a common power to keep everyone in awe, life is a war of every man against every man; so rational people authorise a sovereign with almost unlimited power, in exchange for peace." |
| **Origin** | *Leviathan* (1651), chapter 13: in the state of nature life is "solitary, poor, nasty, brutish, and short". The title is a biblical sea monster, his image of the state. |
| **Mechanism** | People are roughly equal in their ability to harm each other, compete for scarce goods, and fear attack. Without enforcement, even peaceful people must strike first. It is a **security trap**, much like the prisoner's dilemma: everyone would gain from peace, but nobody can safely disarm alone. The sovereign solves it by making breaking the peace costly for all. |
| **Evidence strength** | A philosophical argument. Its central prediction, that collapse of central authority brings violence and poverty, fits many civil wars; whether humans are naturally that hostile is debated by anthropologists. |
| **Limits** | Who protects you from the sovereign? Hobbes says you keep only the right to defend your own life. Critics answer that an all-powerful ruler can be the worst danger of all. |
| **Your world** | During the 1990 to 1991 occupation, Kuwait's own courts, police and ministries could not work inside the country: a stark reminder of what a working state provides before people argue about anything else. |
| **Non-example** | A strict manager who wants control. Hobbes's case is about the choice between some sovereign and none, not about how strict a particular authority should be. |
| **Say it well** | "Hobbes's point is that any order beats civil war; the price is that you hand over a lot of power." |`,
        },
        { kind: "xref", to: "pl06-l01", note: "The prisoner's dilemma in the game theory module is the modern form of Hobbes's security trap." },
        {
          kind: "explain",
          prompt: "Why, in Hobbes's state of nature, would even a peaceful person attack first? Explain the trap in two or three sentences.",
          answer: "Because there is nobody to enforce promises, a peaceful person cannot know that others are peaceful too, and being attacked first could be fatal. Striking first, or at least arming, is the safe choice for each individual, so everyone does it and all end up in conflict. Only a common power that punishes aggression breaks the trap.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was John Locke? The Glorious Revolution",
          md: md`**John Locke** (1632 to 1704) was an English physician and philosopher, adviser to a leading opposition politician, the Earl of Shaftesbury, who tried to keep the Catholic heir James from the throne. Locke spent the 1680s in exile in the Netherlands. In **1688**, in the **Glorious Revolution**, King James II was replaced, with little bloodshed in England, by his daughter Mary and her Dutch husband William, and Parliament passed a **Bill of Rights** (1689) limiting royal power. Locke returned and published his **Two Treatises of Government** anonymously (1689). Most scholars think he drafted it earlier, during the crisis of the early 1680s. Why it matters: Locke gave the theory for removing a ruler who breaks his trust, and the American revolutionaries of **1776** borrowed his language.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Locke, consent and the right to resist

| | |
|---|---|
| **Statement** | "People have natural rights to life, liberty and property; they consent to government only to protect those rights, and may resist a government that violates that trust." |
| **Origin** | *Second Treatise of Government* (1689). |
| **Mechanism** | Locke's state of nature is not war but **inconvenient**: people know moral law, but there is no impartial judge and no enforcement. Government is a **trust**: a limited agent appointed to judge and enforce. Because it is limited, it can exceed its mandate, and then the people may replace it. |
| **Evidence strength** | Philosophical; enormously influential. The US Declaration of Independence (1776) echoes it: "life, liberty and the pursuit of happiness", governments "deriving their just powers from the consent of the governed". |
| **Limits** | **Tacit consent**: Locke says that by living in a country and using its roads you consent. Critics reply that this is not real consent if you cannot easily leave. His focus on property also raised questions about those who own none. |
| **Your world** | A citizen who says "the state must not take my land for a power line without fair compensation" argues like Locke: government exists to protect property, so taking it needs due process. |
| **Non-example** | "I did not vote for this minister, so his decisions do not bind me." Locke's consent is to the system of government, not to each official or decision. |
| **Say it well** | "For Locke, government is a trust: it exists to protect our rights, and it loses its claim when it attacks them." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Rousseau? The Enlightenment and the French Revolution",
          md: md`**Jean-Jacques Rousseau** (1712 to 1778) was born in the Calvinist city-republic of **Geneva** and lived mostly in France. He belonged to, and argued with, the **Enlightenment**, the eighteenth-century movement of writers who wanted to rethink religion, science and government by reason. France was then an **absolute monarchy** with sharp inequality between nobles, clergy and everyone else. His books *The Social Contract* and *Emile* (both 1762) were banned in Paris and Geneva. He died in 1778, eleven years before the **French Revolution** of 1789 overthrew the monarchy and proclaimed the sovereignty of the nation; revolutionaries, including Robespierre, honoured him. Why it matters: Rousseau moved sovereignty from the king to the people as a body.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: Rousseau and the general will

| | |
|---|---|
| **Statement** | "Legitimate law is the expression of the **general will**: what the citizens, as one body, want for the common good, not the sum of their private wishes." |
| **Origin** | *The Social Contract* (1762), which opens: "Man is born free, and everywhere he is in chains." |
| **Mechanism** | Each person gives all their rights to the community as a whole, so nobody is subject to another individual; obeying laws you made together is a form of freedom. The general will differs from the **will of all**, which is just the sum of private interests. |
| **Evidence strength** | Philosophical and contested in interpretation. |
| **Limits** | Who decides what the general will is? Rousseau writes that whoever refuses to obey it may be "forced to be free". Twentieth-century critics argued this phrase could justify rulers who claim to speak for the people against actual citizens; defenders say Rousseau meant a small republic of citizens voting on general laws. |
| **Your world** | A neighbourhood deciding on a shared solar car park: the general will asks what is best for the neighbourhood as a whole, not which household shouts loudest. |
| **Non-example** | An opinion poll. A poll measures the will of all (private preferences added up); the general will is what citizens judge best for the common good. |
| **Say it well** | "Rousseau's general will is what we want as citizens, not what each of us wants as a private person." |`,
        },
        {
          kind: "matrix",
          title: "Three contracts at a glance",
          xAxis: ["Power stays with the ruler", "Power returns to the people"],
          yAxis: ["Mild state of nature", "Harsh state of nature"],
          cells: [
            { label: "Hobbes", detail: "Harsh state of nature (war of all against all); near-absolute sovereign; resistance only to save your life." },
            { label: "(empty corner)", detail: "A harsh state of nature with power returning to the people is unstable: fear pushes towards a strong ruler." },
            { label: "(benevolent ruler)", detail: "A mild state of nature with unchecked rulers is rarely defended by contract theorists." },
            { label: "Locke and Rousseau", detail: "Locke: an inconvenient state of nature, limited trust, right to resist. Rousseau: the people themselves are sovereign." },
          ],
          caption: "The worse you think life without a state would be, the more power you are willing to hand over.",
        },
        {
          kind: "explain",
          prompt: "Why does Locke allow resistance while Hobbes almost forbids it? Connect your answer to how bad each thinks the state of nature is.",
          answer: "For Hobbes the state of nature is war, so almost any government is better and weakening the sovereign risks sliding back into chaos. For Locke the state of nature is only inconvenient, so a government that abuses rights can be worse than none, and replacing it is a reasonable risk. The harsher the alternative, the more obedience you owe.",
        },
        { kind: "sources", refs: ["pl19-r3", "pl19-r4", "pl19-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Objections, and a Gulf debate",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was David Hume?",
          md: md`**David Hume** (1711 to 1776) was a Scottish philosopher and historian of the Enlightenment, famous for scepticism about cause and effect and about reason's power to set moral goals (you met his is-ought gap in the philosophy module). Writing in the 1740s, when Britain's government rested on the settlement of 1688, he examined the claim that it rested on consent. Why it matters: his essay "Of the Original Contract" (1748) is still the classic objection to contract theory.`,
        },
        {
          kind: "md",
          md: md`### The strongest objections

1. **Nobody signed (Hume).** Almost all governments began in conquest or usurpation. And "you consent by staying" is weak: Hume compares it to a man carried aboard a ship while asleep, who is told he consented to the captain because he did not jump into the sea.
2. **Who was left out?** Early contracts were made, in practice, by property-owning men. Women, the poor and colonised peoples were bound without being parties. Modern critics have written whole books on these exclusions.
3. **Defenders' reply.** Later philosophers recast the contract as **hypothetical**: a government is legitimate if free and equal people **would** agree to it. That turns the contract from a history into a **test**. (The law and justice module develops this with Rawls's veil of ignorance.)`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the 'rentier state' theory?",
          md: md`In the **1970s and 1980s**, after oil prices rose sharply and Gulf governments' revenues grew, economists and political scientists asked how states funded by oil sales differ from states funded by taxing citizens. The term **rentier state** was popularised by **Hazem Beblawi** (an Egyptian economist, later briefly Egypt's prime minister) and **Giacomo Luciani** (an Italian political economist) in their edited volume *The Rentier State* (1987). A **rent** here is income from a natural resource rather than from citizens' work. Why it matters: it is one of the most cited, and most debated, ideas about Gulf politics.`,
        },
        {
          kind: "md",
          md: md`### Discussing the "rentier bargain" carefully

The theory's core claim: where the state is funded by resource rents rather than taxes, it can offer citizens public jobs, subsidised utilities and services **without** taxing them, and political expectations form around distribution rather than representation. Some summarise it, reversing the American revolutionary slogan, as "no taxation, no representation".

This is a **contested social contract model**, not a law. Critics point out that Gulf states differ a lot from one another, that Kuwait has had an elected parliament with powers to question ministers since 1963 (with periods of suspension) despite oil wealth, and that citizens' expectations have many sources besides oil (tradition, religion, nationalism). Use it as a lens, never as a verdict.

**Why it matters to you**: when electricity tariff reform is debated, people are arguing about the terms of a contract. A Hobbesian frames it as stability; a Lockean as fairness to property and contracts; a Rousseauian as what citizens together judge best for the country's future; a rentier-state theorist as renegotiating an implicit bargain.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Handle with care",
          md: md`- How well rentier-state theory explains any particular Gulf country is debated in the academic literature; do not present it as settled.
- The figure of about 200,000 deaths in the English Civil War is a common modern estimate for England alone; estimates vary, and deaths in Scotland and Ireland are counted separately.`,
        },
        {
          kind: "question",
          question: {
            id: "pl19-l02-p1",
            type: "mcq",
            prompt: md`A protester says: "This government seized our homes without a court order, so it has lost its right to rule us, and we may replace it." Which thinker does this argument follow most closely?`,
            options: ["Hobbes", "Locke", "Rousseau", "Machiavelli"],
            answer: 1,
            explanation: md`Government as a limited trust to protect property and rights, forfeited when it violates them: that is Locke's argument and the one the American Declaration of Independence borrowed.`,
            concepts: ["pl19.locke-consent"],
            difficulty: 1,
          },
        },
        {
          kind: "question",
          question: {
            id: "pl19-l02-p2",
            type: "mcq",
            prompt: md`A minister says: "We ran a survey; 62 % of households want lower bills, so lower bills are the general will." What would Rousseau say?`,
            options: [
              "Correct: the general will is the majority view.",
              "That is the will of all, the sum of private preferences; the general will is what citizens judge best for the common good.",
              "The general will can only be expressed by the ruler.",
              "Surveys are the only legitimate form of consent.",
            ],
            answer: 1,
            explanation: md`Rousseau separates private wants added together from a judgement about the common good made by citizens as citizens. (The 62 % figure is illustrative.)`,
            concepts: ["pl19.rousseau-general-will"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using the contract in conversation",
      blocks: [
        {
          kind: "md",
          md: md`### Say it in three lengths

| Length | What you say |
|---|---|
| **One line** | "Social contract theory says government is justified because people would agree to it to escape life without one." |
| **Twenty seconds** | "Hobbes said we give up liberty for security; Locke said government is a trust to protect our rights and can be replaced; Rousseau said the people as a body should rule." |
| **One minute** | Add Hume's objection (nobody signed) and the modern reply (it is a test of legitimacy, not history), then a live example such as utility subsidies. |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Treating the state of nature as prehistory.** It is a thought experiment.
- **Making Hobbes a villain.** He wanted peace after a civil war; his sovereign could be an assembly as well as a king.
- **Quoting "forced to be free" without context.** It is easy to make Rousseau sound sinister; give the debate, not a caricature.
- **Taking sides on a specific country's bargain** in mixed company. Describe the models and let people apply them.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a younger cousin, without jargon, why Hobbes and Locke disagree about whether people may overthrow a bad government.",
          keyPoints: [
            "Both imagine life without any government and ask what people would agree to.",
            "Hobbes thinks life without government is war, so almost any ruler is better and you should obey except to save your life.",
            "Locke thinks life without government is only inconvenient, so government is a limited trust to protect rights.",
            "If a Lockean government attacks the rights it exists to protect, people may replace it.",
            "The harsher you imagine the alternative, the more power you are willing to give the ruler.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl19-l02-p3",
            type: "short",
            prompt: md`In 100 to 150 words, describe the "contract" between a public electricity utility and its customers in Kuwait as each of Hobbes, Locke and Rousseau would see it. Keep it neutral; one or two sentences per thinker, then one sentence on what changes when the bargain is renegotiated.`,
            rubric: [
              "Hobbes: reliable supply as part of order and security; the authority decides terms.",
              "Locke: fair terms, protection of property and contracts, due process for changes.",
              "Rousseau: what citizens together judge best for the common good, including future generations.",
              "A sentence on renegotiation (for example tariff reform) that stays neutral.",
              "Accurate use of each thinker; no claims presented as facts about current policy.",
            ],
            modelAnswer: md`Hobbes would see reliable electricity as part of the order the state guarantees: in summer heat, a blackout is a security problem, and the authority must set terms that keep the system running. Locke would stress fair dealing: customers pay under known rules, and the state must not change them arbitrarily or take property without due process. Rousseau would ask what citizens, thinking as citizens rather than as bill-payers, judge best for the country, including the cost to future generations of burning oil for subsidised power. Renegotiating the bargain, for example through tariff reform, therefore needs all three: continuity of supply, fair and transparent rules, and a public case about the common good.`,
            explanation: md`A good answer uses each lens accurately and avoids taking a political position on current policy.`,
            concepts: ["pl19.hobbes-leviathan", "pl19.locke-consent", "pl19.rousseau-general-will"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl19-l02-q1",
      type: "order",
      prompt: "Put these works in the order they were published.",
      items: ["Hobbes, Leviathan", "Locke, Two Treatises of Government", "Rousseau, The Social Contract", "American Declaration of Independence"],
      explanation: md`1651, 1689, 1762, 1776. The order also tracks the shift from security, to rights and consent, to popular sovereignty in revolution.`,
      concepts: ["pl19.social-contract"],
      difficulty: 1,
    },
    {
      id: "pl19-l02-q2",
      type: "mcq",
      prompt: "Which event most directly shaped Hobbes's fear of a world without a strong sovereign?",
      options: ["The French Revolution", "The English Civil War", "The Glorious Revolution", "The fall of Constantinople"],
      answer: 1,
      explanation: md`Hobbes wrote Leviathan (1651) at the end of the English Civil War (1642 to 1651), in which the king was executed. The French Revolution came long after his death.`,
      concepts: ["pl19.hobbes-leviathan"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl19-l02-q3",
      type: "mcq",
      prompt: "What is Hume's main objection to the social contract?",
      options: [
        "Contracts are not binding without a sovereign.",
        "Governments almost all began in force, and staying in a country is not real consent when leaving is hard.",
        "The general will cannot be known.",
        "Natural rights do not exist.",
      ],
      answer: 1,
      explanation: md`"Of the Original Contract" (1748) and the image of the man carried aboard a ship while asleep.`,
      concepts: ["pl19.contract-critiques"],
      difficulty: 2,
    },
    {
      id: "pl19-l02-q4",
      type: "multi",
      prompt: "Which statements fit Locke? (Select all that apply.)",
      options: [
        "Government is a trust that can be forfeited.",
        "The state of nature is a war of all against all.",
        "People have natural rights to life, liberty and property.",
        "Living in a country and using its roads can count as tacit consent.",
        "Whoever refuses to obey the general will may be forced to be free.",
      ],
      answer: [0, 2, 3],
      explanation: md`The war of all against all is Hobbes; "forced to be free" is Rousseau.`,
      concepts: ["pl19.locke-consent", "pl19.hobbes-leviathan", "pl19.rousseau-general-will"],
      difficulty: 2,
    },
    {
      id: "pl19-l02-q5",
      type: "mcq",
      prompt: "Why do modern defenders call the social contract 'hypothetical'?",
      options: [
        "Because historians proved it happened only in England.",
        "Because it tests legitimacy by asking what free and equal people would agree to, not what was signed.",
        "Because it applies only to future governments.",
        "Because it was never published.",
      ],
      answer: 1,
      explanation: md`Turning history into a test answers Hume's objection: the question becomes whether reasonable people could accept the arrangement.`,
      concepts: ["pl19.contract-critiques", "pl19.social-contract"],
      difficulty: 2,
    },
    {
      id: "pl19-l02-q6",
      type: "decision",
      prompt: md`At a diwaniya someone says: "Rousseau was the father of dictatorship." What is the most accurate response?`,
      options: [
        { text: "Agree; 'forced to be free' proves it.", score: 0.1, feedback: "That is one critical reading, stated as fact." },
        { text: "Say it is a debated reading: some critics argued the general will could be abused by rulers claiming to speak for the people; others read him as a theorist of small-republic self-government.", score: 1, feedback: "Accurate and fair to both sides." },
        { text: "Say Rousseau supported absolute monarchy.", score: 0, feedback: "He placed sovereignty in the people, not the king." },
      ],
      explanation: md`Present the interpretation and its critics; avoid caricature.`,
      concepts: ["pl19.rousseau-general-will"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl19-l02-f1", front: "Social contract theory in one sentence", back: "Government is justified because people would agree to it to leave a state of nature without government.", concepts: ["pl19.social-contract"] },
    { id: "pl19-l02-f2", front: "Hobbes: life in the state of nature is...", back: "'Solitary, poor, nasty, brutish, and short' (Leviathan, 1651): a war of all against all.", concepts: ["pl19.hobbes-leviathan"] },
    { id: "pl19-l02-f3", front: "Why did the English Civil War matter to Hobbes's theory?", back: "He watched authority collapse into war and the king's execution, so he argued that almost any undisputed sovereign beats chaos.", concepts: ["pl19.hobbes-leviathan"] },
    { id: "pl19-l02-f4", front: "Locke: what is government for?", back: "A limited trust to protect natural rights to life, liberty and property.", concepts: ["pl19.locke-consent"] },
    { id: "pl19-l02-f5", front: "Locke: when may people resist government?", back: "When it violates the trust by attacking the rights it exists to protect.", concepts: ["pl19.locke-consent"] },
    { id: "pl19-l02-f6", front: "Rousseau: general will versus will of all", back: "General will: what citizens as a body judge best for the common good. Will of all: private interests added up.", concepts: ["pl19.rousseau-general-will"] },
    { id: "pl19-l02-f7", front: "Opening line of Rousseau's The Social Contract (1762)", back: "'Man is born free, and everywhere he is in chains.'", concepts: ["pl19.rousseau-general-will"] },
    { id: "pl19-l02-f8", front: "Hume's ship image against the social contract", back: "A man carried aboard asleep has not consented to the captain just because he does not jump into the sea; staying is not consent.", concepts: ["pl19.contract-critiques"] },
    { id: "pl19-l02-f9", front: "Why does Hobbes give the ruler more power than Locke does?", back: "His state of nature is war, so the alternative to obedience is worse; Locke's is only inconvenient.", concepts: ["pl19.hobbes-leviathan", "pl19.locke-consent"] },
    { id: "pl19-l02-f10", front: "Rentier-state theory: core claim (contested)", back: "States funded by resource rents can distribute benefits without taxing citizens, which shapes political expectations.", concepts: ["pl19.social-contract"] },
    { id: "pl19-l02-f11", front: "At the ministry, tariff reform is a renegotiation of what?", back: "An implicit social contract between state and citizens over who pays for public services.", concepts: ["pl19.social-contract"] },
  ],
};

export default lesson;
