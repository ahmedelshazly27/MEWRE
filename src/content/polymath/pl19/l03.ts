import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl19-l03",
  title: "Dividing power: Montesquieu and the forms of democracy",
  summary:
    "How to stop power from abusing itself: Montesquieu's separation of powers and Madison's checks and balances; the main forms of democracy (direct and representative, parliamentary and presidential); and the difference between electoral and liberal democracy, with the tyranny of the majority. With Kuwait's 1962 constitution as a careful example.",
  minutes: 30,
  takeaway:
    "Power is safest when it is divided and each part can check the others; democracy is more than elections: it also needs rights, courts and limits that protect people from the majority.",
  apply:
    "Choose one big public decision in the news this week (in Kuwait or abroad). Write three lines: which branch made it, which branch could check it, and how. If you cannot name a check, note that too.",
  objectives: [
    "You can state Montesquieu's separation of powers and explain how checks and balances make it work.",
    "You can distinguish direct from representative democracy and parliamentary from presidential systems.",
    "You can explain the difference between electoral and liberal democracy and the idea of the tyranny of the majority.",
    "You can describe the basic structure of Kuwait's 1962 constitution accurately and neutrally.",
  ],
  concepts: [
    { id: "pl19.separation-of-powers", name: "Separation of powers", description: "Montesquieu (The Spirit of the Laws, 1748): liberty requires that legislative, executive and judicial power are held by different hands, so that power checks power.", competency: "pl-society", related: ["pl19.checks-balances", "pl19.locke-consent"] },
    { id: "pl19.checks-balances", name: "Checks and balances", description: "Each branch has tools to restrain the others (veto, override, judicial review, questioning, budgets), so that, in Madison's words, ambition is made to counteract ambition.", competency: "pl-society", related: ["pl19.separation-of-powers", "pl05.incentives"] },
    { id: "pl19.democracy-forms", name: "Forms of democracy", description: "Direct democracy (citizens decide) versus representative (citizens elect deciders); parliamentary systems (government answers to parliament) versus presidential (separately elected executive with a fixed term).", competency: "pl-society", related: ["pl19.liberal-democracy", "pl19.rousseau-general-will"] },
    { id: "pl19.liberal-democracy", name: "Liberal versus electoral democracy", description: "Electoral democracy has competitive elections; liberal democracy adds the rule of law, protected rights and independent courts. Without them, majorities can oppress minorities (the tyranny of the majority).", competency: "pl-society", related: ["pl19.democracy-forms", "pl19.checks-balances"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Dividing power, and what democracy means",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Kuwait's constitution divides power between the Amir, the government and the National Assembly, and an Audit Bureau and the courts can check what ministries do. Your tenders, budgets and contracts pass through those checks. Understanding why systems are built this way, and the vocabulary for comparing them, lets you discuss politics in any country precisely and without heat.`,
        },
        {
          kind: "timeline",
          title: "Dividing power: anchor dates",
          events: [
            { year: -508, label: "Athenian democracy begins", detail: "Reforms of Cleisthenes in Athens." },
            { year: 1748, label: "Montesquieu, The Spirit of the Laws" },
            { year: 1787, label: "US Constitution drafted", detail: "Three separate branches with mutual checks." },
            { year: 1788, label: "Madison's Federalist No. 51" },
            { year: 1835, label: "Tocqueville warns of the tyranny of the majority" },
            { year: 1947, label: "Churchill: 'the worst form of government except...'" },
            { year: 1962, label: "Kuwait's constitution promulgated" },
          ],
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Montesquieu?",
          md: md`**Charles-Louis de Secondat, Baron de Montesquieu** (1689 to 1755) was a French noble and judge in Bordeaux under the absolute monarchy of Louis XIV and Louis XV, when the king made law, ran the government and could imprison people without trial. He first became famous for the **Persian Letters** (1721), a satire in which two Persian travellers describe Paris to friends at home. From **1729 to 1731** he lived in England and admired how its constitution, after the revolution of 1688, spread power between king, Parliament and courts. In **1748** he published **The Spirit of the Laws**, a vast comparison of governments and laws across the world. Why it matters: it gave the separation of powers its classic form, and the authors of the American Constitution quoted him constantly.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the separation of powers

| | |
|---|---|
| **Statement** | "When the power to make law, to execute it and to judge are joined in the same hands, there is no liberty; power must be arranged so that **power checks power**." |
| **Origin** | *The Spirit of the Laws* (1748), book 11, chapter 6, on the English constitution. |
| **Mechanism** | If one person writes the law, enforces it and judges you under it, nothing stops abuse. Splitting the three functions means that to harm you, several independent bodies must agree. |
| **Evidence strength** | A design principle. Comparative research generally links **independent courts** and constraints on the executive with stronger property rights and less arbitrary rule, though causation is hard to prove. |
| **Limits** | Montesquieu partly misread England, where the government sits inside Parliament. Strict separation can also bring **gridlock**: branches block each other and nothing gets done. |
| **Your world** | A ministry that wrote its own tender rules, awarded the contract and then judged complaints about it would be all three branches in one. That is why procurement systems separate rule-making, award and appeals. |
| **Non-example** | Dividing tasks among departments for efficiency. Separation of powers is about preventing abuse, not about specialisation. |
| **Say it well** | "Montesquieu's idea is simple: whoever makes the rules should not also enforce them and judge them." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was James Madison? The Federalist Papers",
          md: md`After the American colonies won independence from Britain (1776 to 1783), their first loose union proved too weak to tax or defend itself. In **1787** delegates met in Philadelphia and drafted a new **Constitution** with three separate branches: Congress (law), a President (execution) and a Supreme Court. To persuade New York to ratify it, **Alexander Hamilton, James Madison and John Jay** wrote 85 newspaper essays, the **Federalist Papers** (1787 to 1788). **James Madison** (1751 to 1836), later the fourth American president, wrote No. 51. Why it matters: it explains how separation actually works in practice, through checks.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: checks and balances

| | |
|---|---|
| **Statement** | "Give each branch the means and the motive to resist the others: **ambition must be made to counteract ambition**." |
| **Origin** | Madison, *Federalist* No. 51 (1788), which adds: "If men were angels, no government would be necessary." |
| **Mechanism** | Separation alone is a wall on paper. Checks are tools: a veto, the power of the purse, the power to question or remove ministers, **judicial review** (courts striking down unlawful acts). Each office-holder defends their own power, and that self-interest protects the public. It is incentive design, not trust in good people. |
| **Evidence strength** | A design principle, widely copied; its effects depend on details and on political culture. |
| **Limits** | Checks only work if the people holding them are independent and willing. Too many checks create veto points that block reform. |
| **Your world** | The Audit Bureau reviewing a large contract, a parliamentary question to a minister, a tender appeal: each slows your project and each is a check on how public money is spent. |
| **Non-example** | A single strong reviewer who approves everything. One gate is control, not balance: balance needs actors with separate interests. |
| **Say it well** | "Madison did not trust anyone with power, so he made the powerful watch each other." |`,
        },
        { kind: "xref", to: "pl05.incentives", note: "Checks and balances are incentive design applied to government; see the economics module on incentives." },
        {
          kind: "explain",
          prompt: "Why is Madison's 'ambition must be made to counteract ambition' a cleverer safeguard than simply choosing honest officials?",
          answer: "Honest officials cannot be guaranteed and can change once in office. Madison's design uses each office-holder's self-interest: a legislator defends the legislature's powers against the executive because it is his own power at stake. Abuse is restrained even when people are not angels, which is exactly the case government is needed for.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Athenian democracy?",
          md: md`**Athens** was a Greek city-state. From the reforms of **Cleisthenes in 508 BCE** until the late fourth century BCE, its adult male citizens met in an **Assembly** to vote directly on laws, war and peace; many officials were chosen **by lot**, and juries had hundreds of members. Women, slaves and resident foreigners could not take part, so citizens were a minority of the population. It is the origin of the word democracy (Greek *demos*, people, *kratos*, rule). Why it matters: it is the model of **direct** democracy against which modern representative systems are compared.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the forms of democracy

**Direct or representative.** In a **direct** democracy citizens decide themselves (ancient Athens; today, referendums and Swiss local assemblies). In a **representative** democracy they elect people who decide. Large modern states are representative, with occasional direct elements.

**Parliamentary or presidential.**

| | Parliamentary (for example the UK, India, Japan) | Presidential (for example the USA, Brazil) |
|---|---|---|
| **Executive comes from** | The parliament's majority; the prime minister leads | A separate election; the president leads |
| **Can parliament remove the government?** | Yes, by a vote of no confidence | Only by impeachment for serious wrongdoing |
| **Strength** | Fast, unified action when one party has a majority | Clear separation; fixed terms give stability |
| **Weakness** | Executive and legislature are fused, so checks come mainly from courts and opposition | Gridlock when president and congress disagree |

Many systems are mixed: **semi-presidential** France has both a president and a prime minister; **constitutional monarchies** combine a hereditary head of state with elected bodies, with very different balances between the two (compare the UK, Jordan and Morocco).

The Dutch-born American political scientist **Arend Lijphart**, comparing 36 democracies in *Patterns of Democracy* (1999), adds another axis: **majoritarian** democracies concentrate power in the winning party, while **consensus** democracies share it through coalitions and power-sharing, which he argues suits divided societies.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Tocqueville and Churchill?",
          md: md`**Alexis de Tocqueville** (1805 to 1859) was a French aristocrat who toured the young United States in 1831 to 1832 and wrote **Democracy in America** (1835 and 1840), admiring its energy but warning that an all-powerful majority could crush minorities and dissent. The British philosopher **John Stuart Mill** took up the phrase in *On Liberty* (1859). **Winston Churchill** (1874 to 1965) led Britain through the **Second World War** (1939 to 1945) and then lost the 1945 election. As opposition leader, in the House of Commons on **11 November 1947**, he said that "it has been said that democracy is the worst form of Government except all those other forms that have been tried from time to time". Note "it has been said": he presented it as an existing saying.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: electoral versus liberal democracy

| | |
|---|---|
| **Statement** | "Elections make a democracy **electoral**; protected rights, the rule of law and independent courts make it **liberal**. The two can come apart." |
| **Origin** | The worry is old (Tocqueville's **tyranny of the majority**, 1835). The modern label "illiberal democracy" was popularised by the Indian-born American journalist Fareed Zakaria, editor of a leading foreign-policy magazine, in a 1997 *Foreign Affairs* essay about governments that win elections and then erode rights and courts. |
| **Mechanism** | A majority can vote to harm a minority, silence critics or extend its own term. Constitutional rights and courts put some questions beyond a simple vote. |
| **Evidence strength** | Well established as a distinction; measuring "how liberal" a democracy is involves judgement, and indices disagree at the margins. |
| **Limits** | Courts are not elected, so giving them more power can itself be called undemocratic; every system strikes its own balance. |
| **Your world** | A vote to cut services in one region to fund another may be legal; a vote to deny one group the right to bid for public contracts would violate equal treatment however large the majority. |
| **Non-example** | Losing an election. Being outvoted on a policy is democracy working; tyranny of the majority means violating rights, not losing a vote. |
| **Say it well** | "Elections tell you who governs; rights and courts tell you what even the winners cannot do." |`,
        },
        {
          kind: "explain",
          prompt: "Why might a country with free elections still fail to protect liberty? Use the idea of the tyranny of the majority.",
          answer: "Elections decide who holds power but do not by themselves limit what that power may do. A winning majority could restrict minorities, punish critics or change rules to stay in office. Liberty needs rights and independent courts that are protected from a simple majority vote.",
        },
        { kind: "sources", refs: ["pl19-r6", "pl19-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Kuwait's constitution and discrimination practice",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "How did Kuwait's constitution come about?",
          md: md`Kuwait became fully independent from British protection on **19 June 1961**, under **Amir Abdullah Al-Salem Al-Sabah**. A Constituent Assembly, mostly elected, drafted a constitution, which the Amir promulgated on **11 November 1962**; elections for the first National Assembly followed in **January 1963**. Oil revenues were transforming the country, and the new state was building ministries, schools and hospitals at speed. Why it matters: the constitution is the frame in which your ministry, its budget and its oversight operate.`,
        },
        {
          kind: "md",
          md: md`### Kuwait's 1962 constitution in Montesquieu's terms

Stated carefully, at the level of structure:

- The constitution describes Kuwait as a **hereditary emirate** whose system of government is democratic, with sovereignty residing in the nation.
- It names **three powers**: legislative (the Amir and the National Assembly), executive (the Amir, the cabinet and ministers) and judicial (the courts).
- The **National Assembly** has **50 elected members**; ministers who are not elected members also sit in it as members by virtue of office.
- Checks include the Assembly's power to **question ministers** (*istijwab*) and to vote no confidence in an individual minister, and courts including a **Constitutional Court** (established 1973).
- In Lijphart's and Montesquieu's terms it is a **mixed** system: a hereditary head of state with strong powers, an elected assembly with real oversight tools, and separation "in cooperation" rather than strict separation.

The Assembly has been suspended for periods in Kuwait's history (for example 1976 to 1981 and 1986 to 1992), and in **May 2024** the Amir dissolved it and suspended some constitutional articles for a period of up to four years. Describe this as fact, without verdicts; people in Kuwait hold a range of views about it.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting",
          md: md`- The constitution's wording on separation of powers (commonly cited as Article 50, describing powers that are separate but cooperate) and on sovereignty (Article 6) is given here in paraphrase; read the official text before quoting it.
- The details of the 2024 suspension (which articles, for how long) should be checked against official sources before you rely on them in writing.`,
        },
        {
          kind: "question",
          question: {
            id: "pl19-l03-p1",
            type: "mcq",
            prompt: md`In country A, parliament can remove the prime minister by a vote of no confidence. In country B, the head of government is elected separately for a fixed term and can be removed only by impeachment. Which is which?`,
            options: [
              "A is presidential, B is parliamentary",
              "A is parliamentary, B is presidential",
              "Both are parliamentary",
              "Both are direct democracies",
            ],
            answer: 1,
            explanation: md`Confidence votes define parliamentary systems; a separately elected, fixed-term executive defines presidential ones.`,
            concepts: ["pl19.democracy-forms"],
            difficulty: 1,
          },
        },
        {
          kind: "question",
          question: {
            id: "pl19-l03-p2",
            type: "mcq",
            prompt: md`Which of these is an example of **tyranny of the majority** rather than ordinary democratic politics?`,
            options: [
              "A party wins an election and raises fuel prices against the opposition's wishes.",
              "A majority votes to ban a minority religious group from holding public jobs.",
              "Parliament rejects a budget proposed by the government.",
              "A referendum approves a new public holiday.",
            ],
            answer: 1,
            explanation: md`Losing a policy vote is normal. Removing equal rights from a group because it is outnumbered is what Tocqueville and Mill warned about.`,
            concepts: ["pl19.liberal-democracy"],
            difficulty: 1,
          },
        },
        {
          kind: "explain",
          prompt: "Why does a parliamentary system rely more on courts and the opposition for checks than a presidential system does?",
          answer: "In a parliamentary system the government is drawn from and supported by the parliamentary majority, so the executive and legislature are largely fused and rarely check each other. The real restraints therefore come from courts, the opposition, the press and internal party pressure. In a presidential system the separately elected legislature is itself a check on the executive.",
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about political systems well",
      blocks: [
        {
          kind: "md",
          md: md`### Useful moves in conversation

- **Ask "who can check this?"** rather than "is this good or bad?". It is neutral, analytical and usually reveals the real issue.
- **Use the right words**: parliamentary versus presidential, electoral versus liberal, separation versus fusion of powers. Precision earns trust.
- **Quote Churchill accurately**: "it has been said that democracy is the worst form..."; mention it was 1947.
- **At work**, remember that checks are the system doing its job. A good file anticipates the Audit Bureau's and the Assembly's questions instead of resenting them.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Equating democracy with elections only.** Rights and courts are half of it.
- **Thinking separation means no cooperation.** Most constitutions, Kuwait's included, ask the powers to cooperate.
- **Ranking countries in mixed company.** Describe structures; let others draw conclusions.
- **Misquoting Churchill as the author** of the "worst form" line without the "it has been said".`,
        },
        {
          kind: "question",
          question: {
            id: "pl19-l03-p3",
            type: "short",
            prompt: md`A foreign investor visiting Kuwait asks you: "How is power divided here, and who can check the government on a big energy contract?" Write a neutral answer of 100 to 150 words.`,
            rubric: [
              "Names the three powers and the main bodies (Amir, cabinet, National Assembly, courts).",
              "Mentions at least two real checks relevant to a contract (for example parliamentary questioning, audit, tender appeals, courts).",
              "Is accurate about the mixed nature of the system and does not overstate or understate any institution.",
              "Acknowledges current circumstances neutrally if relevant (for example that the Assembly has been suspended at times).",
              "Professional, neutral tone suitable for an investor.",
            ],
            modelAnswer: md`Kuwait's 1962 constitution sets up a hereditary emirate with three powers: legislative power shared by the Amir and an elected National Assembly, executive power held by the Amir with the cabinet and ministers, and judicial power in the courts, including a Constitutional Court. On a large energy contract, several checks normally apply: the tender process run under public procurement law, with appeals; review of major contracts by the State Audit Bureau; and, when the Assembly is sitting, members' power to ask questions and to question ministers formally. The Assembly has been suspended at certain periods, most recently from 2024, so it is worth checking the current position with counsel. Practically, expect thorough documentation and audit review before award.`,
            explanation: md`A good answer describes structure and checks accurately and stays neutral about politics.`,
            concepts: ["pl19.separation-of-powers", "pl19.checks-balances"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl19-l03-q1",
      type: "mcq",
      prompt: "According to Montesquieu, why must legislative, executive and judicial power be held by different hands?",
      options: [
        "To make government more efficient",
        "Because when one body makes, enforces and judges the law there is no protection against abuse",
        "Because kings cannot understand law",
        "To give each region its own government",
      ],
      answer: 1,
      explanation: md`The Spirit of the Laws (1748): power must check power, or there is no liberty.`,
      concepts: ["pl19.separation-of-powers"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl19-l03-q2",
      type: "mcq",
      prompt: "Madison's 'ambition must be made to counteract ambition' describes which design idea?",
      options: ["Direct democracy", "Checks and balances", "The general will", "Tacit consent"],
      answer: 1,
      explanation: md`Federalist No. 51 (1788): give each branch the means and motive to resist the others.`,
      concepts: ["pl19.checks-balances"],
      difficulty: 1,
    },
    {
      id: "pl19-l03-q3",
      type: "order",
      prompt: "Order these from earliest to latest.",
      items: ["Athenian democracy under Cleisthenes", "Montesquieu's The Spirit of the Laws", "The US Constitution", "Tocqueville's Democracy in America", "Kuwait's constitution"],
      explanation: md`508 BCE, 1748, 1787, 1835, 1962.`,
      concepts: ["pl19.separation-of-powers", "pl19.democracy-forms"],
      difficulty: 1,
    },
    {
      id: "pl19-l03-q4",
      type: "multi",
      prompt: "Which features are typical of a parliamentary system? (Select all that apply.)",
      options: [
        "The government can be removed by a vote of no confidence.",
        "The head of government is elected separately for a fixed term.",
        "The prime minister usually leads the largest party or coalition in parliament.",
        "Executive and legislature are largely fused.",
      ],
      answer: [0, 2, 3],
      explanation: md`A separately elected fixed-term executive is the mark of a presidential system.`,
      concepts: ["pl19.democracy-forms"],
      difficulty: 2,
    },
    {
      id: "pl19-l03-q5",
      type: "mcq",
      prompt: "What separates a liberal democracy from a merely electoral one?",
      options: [
        "More frequent elections",
        "Protected rights, the rule of law and independent courts that limit what majorities can do",
        "A larger parliament",
        "A presidential rather than parliamentary system",
      ],
      answer: 1,
      explanation: md`Both have elections; the liberal one also limits power through rights and courts.`,
      concepts: ["pl19.liberal-democracy"],
      difficulty: 1,
    },
    {
      id: "pl19-l03-q6",
      type: "decision",
      prompt: md`Your project is delayed because the Audit Bureau asks detailed questions about a large contract. A colleague says: "These checks are pure bureaucracy; let us find a way around them." Best response?`,
      options: [
        { text: "Agree and split the contract into smaller ones to avoid review.", score: 0, feedback: "Contract splitting to evade review is exactly the abuse checks exist to stop, and it is usually illegal." },
        { text: "Treat the review as a check doing its job: answer fully, and next time prepare the file to anticipate the questions.", score: 1, feedback: "Madison's logic: the check protects public money; good preparation reduces the delay." },
        { text: "Escalate to the minister to override the auditors.", score: 0.2, feedback: "Undermines a check and may not be legally possible." },
      ],
      explanation: md`Checks slow decisions by design; the professional response is to work with them, not around them.`,
      concepts: ["pl19.checks-balances"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl19-l03-f1", front: "Separation of powers (Montesquieu, 1748)", back: "Law-making, execution and judging must be held by different hands so that power checks power.", concepts: ["pl19.separation-of-powers"] },
    { id: "pl19-l03-f2", front: "Why did Montesquieu admire England?", back: "After 1688 its constitution spread power among king, Parliament and courts, which he saw as the basis of liberty.", concepts: ["pl19.separation-of-powers"] },
    { id: "pl19-l03-f3", front: "Madison, Federalist No. 51: how to restrain power", back: "Make ambition counteract ambition: give each branch the means and motive to resist the others.", concepts: ["pl19.checks-balances"] },
    { id: "pl19-l03-f4", front: "When do checks and balances fail?", back: "When the people holding the checks are not independent or not willing to use them.", concepts: ["pl19.checks-balances"] },
    { id: "pl19-l03-f5", front: "Direct versus representative democracy", back: "Direct: citizens decide themselves (Athens, referendums). Representative: citizens elect people who decide.", concepts: ["pl19.democracy-forms"] },
    { id: "pl19-l03-f6", front: "Parliamentary system: how is the government removed?", back: "By a parliamentary vote of no confidence.", concepts: ["pl19.democracy-forms"] },
    { id: "pl19-l03-f7", front: "Main weakness of a presidential system", back: "Gridlock when the president and the legislature are controlled by opposing sides.", concepts: ["pl19.democracy-forms"] },
    { id: "pl19-l03-f8", front: "Tyranny of the majority (Tocqueville, 1835)", back: "A majority using its power to violate the rights of minorities or dissenters.", concepts: ["pl19.liberal-democracy"] },
    { id: "pl19-l03-f9", front: "Churchill on democracy (1947), quoted correctly", back: "'It has been said that democracy is the worst form of Government except all those other forms that have been tried from time to time.'", concepts: ["pl19.democracy-forms"] },
    { id: "pl19-l03-f10", front: "Kuwait's constitution: date and basic structure", back: "11 November 1962; hereditary emirate with three powers and a 50-member elected National Assembly.", concepts: ["pl19.separation-of-powers"] },
    { id: "pl19-l03-f11", front: "At the ministry, what is an Audit Bureau review an example of?", back: "A check and balance: an independent body restraining how the executive spends public money.", concepts: ["pl19.checks-balances"] },
  ],
};

export default lesson;
