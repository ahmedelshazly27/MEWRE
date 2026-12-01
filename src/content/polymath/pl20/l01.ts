import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl20-l01",
  title: "What money is: from temple ledgers to bank deposits",
  summary:
    "The three jobs money does; the barter story from Adam Smith and why anthropologists and historians doubt it; money as credit and as a shared ledger; how commercial banks create most money when they lend; and why central banks exist, from the Bank of England to the Central Bank of Kuwait.",
  minutes: 30,
  takeaway:
    "Money is less a thing than a trusted record of who owes what; most of it today is created by banks when they lend, and central banks exist to keep that trust from breaking.",
  apply:
    "Look at your own bank balance this week and write two sentences: where that money 'is', and what would have to happen for your bank to be unable to pay it. Then ask one colleague whether they think banks lend out savers' deposits, and explain the Bank of England's answer in under a minute.",
  objectives: [
    "You can name the three functions of money and use them to judge whether something (a stone, a cigarette, a token) is money.",
    "You can tell the barter story, say who told it, and give the main historical and anthropological objection to it.",
    "You can explain how a bank loan creates a deposit, why the textbook money multiplier is misleading, and what can cause a bank run.",
    "You can say why central banks were created and what 'lender of last resort' means, with the Kuwaiti example.",
  ],
  concepts: [
    { id: "pl20.money-functions", name: "Functions of money", description: "Money is whatever does three jobs: medium of exchange (accepted in payment), unit of account (prices and debts are written in it) and store of value (it keeps purchasing power over time).", competency: "pl-economics", related: ["pl20.barter-myth", "pl20.credit-money"] },
    { id: "pl20.barter-myth", name: "The barter story and its critics", description: "Adam Smith's story that money arose to fix the inconvenience of barter; anthropologists have found no society that ran on barter before money, and early records show credit and units of account first.", competency: "pl-economics", related: ["pl20.credit-money", "pl20.money-functions"] },
    { id: "pl20.credit-money", name: "Money as credit (a ledger)", description: "The view that money is fundamentally a transferable record of debt, kept on a shared ledger (temple tablets, tally sticks, bank accounts), rather than a commodity.", competency: "pl-economics", related: ["pl20.barter-myth", "pl20.bank-money"] },
    { id: "pl20.bank-money", name: "Banks create money by lending", description: "Most money is bank deposits; when a commercial bank makes a loan it creates a new deposit. Banks keep only a fraction of deposits as reserves (fractional reserve banking), limited in practice by capital rules, demand for loans and central bank policy.", competency: "pl-economics", related: ["pl20.central-bank", "pl20.credit-money"] },
    { id: "pl20.central-bank", name: "Central bank and lender of last resort", description: "A central bank issues the base money, sets the policy interest rate, supervises banks and lends to solvent banks in a panic (Bagehot: lend freely, at a high rate, against good collateral).", competency: "pl-economics", related: ["pl20.bank-money", "pl20.bank-run"] },
    { id: "pl20.bank-run", name: "Bank run", description: "When many depositors withdraw at once because they fear a bank cannot pay; since a bank holds only a fraction of deposits as cash, the fear can make itself true.", competency: "pl-economics", related: ["pl20.bank-money", "pl20.central-bank"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Three jobs, a myth, and the banks",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every project you manage is a promise to pay in Kuwaiti dinars, every venture you found will live or die by its bank balance, and every diwaniya argument about oil prices, the dinar or "printing money" assumes a theory of what money is. Most people, including many with finance degrees, carry a picture (banks lend out savers' deposits; money began with barter) that the people who run central banks themselves say is wrong. Knowing the better picture lets you follow the news, judge claims about crypto or inflation, and sound like someone who has actually thought about it.`,
        },
        {
          kind: "timeline",
          title: "Money and banking: anchor dates",
          events: [
            { year: -3000, label: "Mesopotamian temples keep accounts", detail: md`Debts and rations are recorded on clay tablets in units of silver and barley.` },
            { year: -600, label: "First coins in Lydia", detail: md`Stamped lumps of electrum (a gold and silver alloy) in western Anatolia, today's Turkey (approximate date).` },
            { year: 1024, label: "Song China issues paper money", detail: md`The state takes over the jiaozi notes in Sichuan.` },
            { year: 1609, label: "Bank of Amsterdam", detail: md`A public bank where merchants settle debts by moving balances in a ledger.` },
            { year: 1694, label: "Bank of England founded", detail: md`Set up to lend to the government during a war with France.` },
            { year: 1873, label: "Bagehot's Lombard Street", detail: md`The classic rule for a central bank in a panic.` },
            { year: 1961, label: "Kuwaiti dinar introduced", detail: md`Replaces the Gulf rupee issued by the Reserve Bank of India.` },
            { year: 1969, label: "Central Bank of Kuwait begins work", detail: md`Established by a 1968 law.` },
          ],
          caption: "Notice the order: accounts and credit first, coins thousands of years later, banks that create deposits later still.",
        },
        {
          kind: "md",
          md: md`### Idea 1: money is whatever does three jobs

| | |
|---|---|
| **Statement to memorise** | "Money is anything widely used as a **medium of exchange**, a **unit of account** and a **store of value**." |
| **Origin** | The list goes back to Aristotle and was standardised in nineteenth-century economics textbooks; it is now in every introductory course. |
| **Why it holds** | Each job solves a different problem. A medium of exchange saves you finding someone who wants exactly what you have. A unit of account lets you compare the price of a car and a salary in one number. A store of value lets you earn today and spend next year. |
| **Evidence strength** | **Solid as a definition**: it is a useful checklist, not an empirical law. |
| **Limits** | The jobs can split. In a hyperinflation people keep prices in US dollars (unit of account) but still pay in local notes (medium of exchange). Gold is a store of value but you cannot buy bread with it. |
| **Canonical example** | The Kuwaiti dinar does all three jobs in Kuwait. |
| **From your world** | Your ministry budget is written in KWD (unit of account), contractors are paid in KWD (medium of exchange), and a reserve fund held in KWD keeps value because inflation has been low (store of value). |
| **Non-example** | Airline miles or a supermarket loyalty card: a store of value of sorts, but not generally accepted and nobody writes contracts in them. |
| **Say it well** | "Money is whatever does three jobs at once: people accept it, they price things in it, and it keeps its value. When one job fails, you see trouble." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Adam Smith?",
          md: md`**Adam Smith** (1723 to 1790) was a Scottish moral philosopher at the University of Glasgow, part of the **Scottish Enlightenment**, a burst of thinking in eighteenth-century Edinburgh and Glasgow (David Hume was his friend). Britain was then a trading nation building an empire, and governments still believed a country got rich by hoarding gold and restricting imports. In 1776, the year the American colonies declared independence, Smith published *The Wealth of Nations*, which argued that wealth comes from trade and the division of labour. He is often called the founder of modern economics. Lesson 3 returns to him; here he matters because he told the most famous story about where money came from.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the barter story, and why historians doubt it

| | |
|---|---|
| **Statement to memorise** | "The textbook says money was invented to escape barter. The historical and anthropological record shows credit and units of account first, and no economy that ran on barter before money." |
| **Origin of the story** | Smith, *The Wealth of Nations* (1776), Book I, chapter 4: a butcher has more meat than he needs, the brewer and baker want meat but have nothing he wants, so trade stalls. Economists call this missing **double coincidence of wants**. People therefore settled on a commodity everyone would accept (cattle, salt, metal), and coins followed. |
| **The objection** | The anthropologist **Caroline Humphrey** (1985) reviewed the evidence and reported that no pure barter economy has ever been described, and nothing suggests money emerged from one. The anthropologist **David Graeber** popularised the point in *Debt: The First 5,000 Years* (2011). Mesopotamian temple and palace records show debts written in silver and barley units long before coins: people mostly bought on credit within communities and settled later. |
| **Evidence strength** | **Strong against the story as history**; there is still debate about how universal the credit-first pattern is, and Graeber's wider claims are disputed by some economists and historians. |
| **Where barter does appear** | Among people who already know money but cannot get it: prisoner-of-war camps, collapsing economies, sanctions. That is barter after money, not before it. |
| **Say it well** | "The barter story is a thought experiment, not history. Wherever we have records, credit and accounts came first; coins came much later." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Caroline Humphrey and David Graeber, and what was Mesopotamia?",
          md: md`**Mesopotamia** ("between the rivers") is the land between the Tigris and Euphrates, mostly modern Iraq, where some of the first cities and writing appeared from about 3200 BCE. Temples and palaces stored grain and silver and recorded who owed what on clay tablets; the **shekel** began as a weight of silver used to value debts. **Caroline Humphrey** is a Cambridge anthropologist who studied Mongolia and Siberia; her 1985 article "Barter and Economic Disintegration" examined barter in many societies. **David Graeber** (1961 to 2020) was an American anthropologist at the London School of Economics and an activist. His 2011 book, written just after the 2008 financial crisis, made the credit-first history widely known.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the prisoner-of-war camp economy?",
          md: md`During the Second World War (1939 to 1945), millions of soldiers were held in prison camps. **R. A. Radford**, a British economist captured in the war, described the camp he lived in in a 1945 article in the journal *Economica*. Red Cross parcels gave everyone the same goods, but tastes differed, so trade began. Within weeks, **cigarettes** became the camp's money: prices for jam or chocolate were quoted in cigarettes, and when a new shipment arrived, prices rose. It is a classic case of money emerging, but among men who already knew money well.`,
        },
        {
          kind: "explain",
          prompt: "Why does the POW camp, where cigarettes became money, not rescue Adam Smith's barter story as an account of how money began?",
          answer: md`Because the prisoners came from money economies: they already had the idea of a common unit and simply rebuilt it with the best available commodity. Smith's story is about societies with no idea of money inventing it to escape barter. The records from early societies show credit and units of account first, so the camp shows how money can re-emerge, not how it was first invented.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: banks create most money when they lend

| | |
|---|---|
| **Statement to memorise** | "Most money is bank deposits, and a bank creates a new deposit when it makes a loan. It does not lend out an existing saver's money." |
| **Origin** | Goldsmiths in seventeenth-century London took gold for safekeeping and issued receipts; they found they could lend out more receipts than they held in gold, because not everyone came back at once. That is **fractional reserve banking**: keeping only a fraction of deposits as reserves. The modern account was set out by the Bank of England's economists McLeay, Radia and Thomas in 2014. |
| **Mechanism** | When your bank lends you KWD 10,000, it types KWD 10,000 into your account. Its balance sheet grows on both sides: a loan (asset) and your deposit (liability). New money now exists. When you repay, it disappears. |
| **The textbook version** | The **money multiplier**: if banks must hold reserves of a fraction $r$ of deposits, each unit of central bank money supports up to $1/r$ units of deposits. |
| **Evidence strength** | **Solid** for "loans create deposits" (central banks themselves say it). The textbook multiplier is **misleading as a causal story**: central banks set an interest rate rather than a fixed quantity of reserves, and lending is limited by capital rules, profitable borrowers and demand, not by a fixed reserve ratio. |
| **Limits** | A single bank cannot lend without limit: if the new deposit is spent and moves to another bank, the first bank must settle in reserves, so it needs funding. And it needs capital to absorb losses. |
| **From your world** | When a contractor on your solar project draws on a bank credit line to pay suppliers, new deposits appear in the suppliers' accounts. Credit growth in the Gulf rises and falls with government spending and oil revenue. |
| **Say it well** | "Banks do not lend out your savings. When they lend, they create the deposit. That is why bank lending is literally how most money is born." |`,
        },
        { kind: "equation", formula: "pl20-money-multiplier" },
        {
          kind: "flow",
          title: "How a loan creates money",
          steps: [
            { label: "A borrower asks for a loan", detail: "A contractor needs KWD 10,000 for panels." },
            { label: "The bank checks credit and capital", detail: "Will it be repaid? Does the bank have enough capital under the rules?" },
            { label: "The bank credits a deposit", detail: "Loan (asset) and deposit (liability) both rise by KWD 10,000: new money." },
            { label: "The money is spent", detail: "The deposit moves to the supplier's bank; banks settle in central bank reserves." },
            { label: "Repayment destroys it", detail: "When the loan is repaid, the deposit and the loan both vanish." },
          ],
          caption: "Money creation and destruction happen on bank balance sheets every day.",
        },
        {
          kind: "explain",
          prompt: "If banks create money when they lend, why can a single bank not simply lend without limit?",
          answer: md`Because the borrower spends the new deposit, and it usually ends up in another bank, which the first bank must pay in central bank reserves. So the bank needs funding to cover outflows. It also needs capital to absorb losses if loans go bad, and regulators set minimum capital ratios. Finally, it needs creditworthy borrowers who want to borrow at the going interest rate.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: central banks, the lender of last resort, and runs

| | |
|---|---|
| **Statement to memorise** | "A central bank issues base money, sets the policy interest rate, supervises banks and, in a panic, lends to sound banks so that fear does not destroy them." |
| **Why it is needed** | Because banks hold only a fraction of deposits as cash, a **bank run** (everyone withdrawing at once) can break even a healthy bank. The fear makes itself true. A lender of last resort breaks that loop. |
| **The classic rule** | Walter Bagehot (1873): in a panic, the central bank should **lend freely, at a high rate, against good collateral**. Freely, to stop the panic; at a high rate, so that banks do not use it in normal times; against good collateral, so that it rescues banks that are short of cash, not banks that are bankrupt. |
| **Evidence strength** | **Solid** as practice: every major central bank does this; the hard part is telling a bank short of cash from a bank that is insolvent. |
| **Recent runs** | Northern Rock in Britain (2007), the first run on a British bank since the nineteenth century, with queues outside branches; Silicon Valley Bank in the United States (March 2023), where depositors tried to move tens of billions of dollars in a day by phone app. |
| **In Kuwait** | The **Central Bank of Kuwait** issues the dinar, supervises banks, sets the discount rate and manages the exchange rate. Since 2007 the dinar has been pegged to an undisclosed basket of currencies of Kuwait's main trading partners, unlike the other Gulf currencies, which are pegged to the US dollar. |
| **Say it well** | "A central bank is there so that a rumour cannot destroy a good bank: in a panic it lends freely, against good collateral, at a penalty rate." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Walter Bagehot, and what was the Bank of England?",
          md: md`The **Bank of England** was founded in 1694 as a private company to lend money to King William III, who needed funds for a long war against France. Over the next two centuries it became the government's bank and the bankers' bank. In the nineteenth century, London was the financial centre of the world and banking panics were frequent: in 1866 the large lender Overend, Gurney and Company collapsed and set off a panic. **Walter Bagehot** (1826 to 1877), editor of *The Economist*, wrote *Lombard Street* (1873), named after London's banking street, arguing that the Bank of England must accept its duty to stop panics. His rule is still quoted by central bankers today.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Kuwait's money before and after independence",
          md: md`Before 1961, Kuwait used the **Indian rupee**, a legacy of trade with British India, and from 1959 a special **Gulf rupee** issued by the Reserve Bank of India for the Gulf. Kuwait became independent in **1961** and introduced the **Kuwaiti dinar** the same year, issued at first by a currency board. The **Central Bank of Kuwait** was created by a 1968 law and began operating in 1969. The dinar is one of the highest-valued currency units in the world (one dinar is worth more than three US dollars), which says nothing about the strength of the economy: it reflects only where the unit was set.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What to check before quoting",
          md: md`- The exact wording of Humphrey's 1985 conclusion is often quoted second-hand from Graeber; read the article (*Man*, vol. 20) before quoting it word for word.
- The Lydian coin date (about 600 BCE or somewhat earlier) and the 1024 date for state paper money in Song China are as usually given; historians differ on exact years.
- The composition and weights of the dinar basket are not published by the Central Bank of Kuwait; describe it as "a basket dominated by the US dollar" only as a common analyst view.`,
        },
        { kind: "xref", to: "pl05.gresham", note: "Gresham's law (bad money drives out good) is a rule about money when two kinds must be accepted at the same value; see Polymath module 5." },
        { kind: "sources", refs: ["pl20-r1", "pl20-r2", "pl20-r3"] },
      ],
    },
    {
      layer: "applied",
      title: "Taking money apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "The textbook multiplier, and where it misleads",
          given: md`Suppose a rule says banks must hold reserves equal to 10 % of deposits ($r = 0.10$), and the central bank adds KWD 100 million of reserves to the system. What does the textbook say, and what actually limits the outcome?`,
          steps: [
            { md: md`**Textbook multiplier:** $m = 1/r = 1/0.10 = 10$.` },
            { md: md`**Textbook maximum deposits:** $100 \times 10 = 1{,}000$ million KWD, if every bank lends up to the limit and every dinar is redeposited.` },
            { md: md`**What really limits it:** banks lend when they find creditworthy borrowers at the going rate and have the capital to do so. If businesses do not want to borrow, extra reserves just sit at the central bank. After 2008 the Federal Reserve and the Bank of England added huge reserves and bank deposits grew far less than the multiplier predicted.` },
            { md: md`**Causation runs the other way in practice:** banks lend first, then obtain whatever reserves they need at the policy rate set by the central bank.` },
          ],
          result: md`The multiplier gives a ceiling under a fixed reserve rule, not a prediction. Say: "Lending is limited by demand, capital and the interest rate, not by a fixed multiple of reserves."`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a stricter reserve rule",
          given: md`Under the textbook model, the reserve requirement is raised to 20 % ($r = 0.20$). The banking system holds KWD 50 million of reserves.`,
          steps: [
            { md: md`The multiplier is $1/r$.` },
            { md: md`$m = 1/0.20 = 5$.`, hidden: true, check: { prompt: "Textbook money multiplier", answer: 5, tolerance: { abs: 0.01 } } },
            { md: md`Maximum deposits $= 50 \times m$.` },
            { md: md`$50 \times 5 = 250$ million KWD.`, hidden: true, check: { prompt: "Maximum deposits (KWD million)", answer: 250, unit: "KWD million", tolerance: { abs: 0.5 } } },
          ],
          result: md`Doubling the reserve ratio halves the textbook ceiling. Many central banks no longer use reserve requirements as their main tool; they steer the interest rate instead.`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l01-p1",
            type: "mcq",
            prompt: "On the island of Yap in the Pacific, large stone discs were used to settle debts. Some stones were too heavy to move, and one was said to lie at the bottom of the sea, yet ownership still changed hands. Which idea does this illustrate best?",
            options: [
              "Money as a commodity whose value comes from the metal or stone itself",
              "Money as a shared record of who owns and owes what (a ledger)",
              "The barter economy before money",
              "Gresham's law",
            ],
            answer: 1,
            explanation: md`What mattered was that the community agreed who owned which stone, not where the stone was. That is money as a shared ledger, the same idea as a bank balance. Milton Friedman wrote a well-known 1991 paper on it, "The Island of Stone Money".`,
            concepts: ["pl20.credit-money"],
            difficulty: 2,
          },
        },
        {
          kind: "md",
          md: md`### Is it money? Discrimination practice

| Candidate | Medium of exchange | Unit of account | Store of value | Verdict |
|---|---|---|---|---|
| Kuwaiti dinar | Yes | Yes | Yes (low inflation) | Money |
| Cigarettes in Radford's camp | Yes | Yes | Weakly (they could be smoked) | Money, locally |
| Gold bar in a vault | Rarely | Rarely | Yes | An asset, not money today |
| Bitcoin | Occasionally | Almost never | Volatile | Contested; mostly an asset |
| Zimbabwe dollar in 2008 | Barely | No (prices in USD) | No | Money failing |
| Airline miles | No | No | Some | Not money |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about money without the myths",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong when people talk about money",
          md: md`- **"Banks lend out your deposits."** Wrong way round: loans create deposits.
- **"Money started with barter."** A thought experiment, not history.
- **"The central bank prints the money."** Notes and coins are a small share; most money is bank deposits, created by commercial banks.
- **"A strong dinar means a strong economy."** The dinar's high unit value reflects where it was set in 1961, not productivity.
- **Confusing cash shortage with bankruptcy.** A bank can be short of cash and sound (lend to it) or insolvent (resolve it). Bagehot's rule is only for the first.`,
        },
        {
          kind: "md",
          md: md`### Say it in three lengths

| Length | What you say |
|---|---|
| **One line** | "Money is a trusted ledger of who owes what, and most of it is created by banks when they lend." |
| **Twenty seconds** | Add the myth: "The barter story is Adam Smith's thought experiment; the records from Mesopotamia show credit and accounts thousands of years before coins." |
| **One minute** | Add the system: "Because banks keep only a fraction as cash, a panic can break a good bank. That is why central banks exist: lend freely, against good collateral, at a penalty rate. Kuwait's central bank has done this job since 1969." |`,
        },
        {
          kind: "question",
          question: {
            id: "pl20-l01-p2",
            type: "short",
            prompt: md`A friend at the diwaniya says: "When I put my salary in the bank, the bank lends my money to someone else. And anyway money started when people got tired of swapping goats for wheat." Write what you would reply (about 120 to 180 words): friendly, correct on both points, with one concrete example.`,
            rubric: [
              "Friendly and non-lecturing tone suited to a social setting.",
              "Corrects the lending point: loans create new deposits; banks do not hand out existing deposits.",
              "Mentions a limit on lending (capital, borrowers, central bank rate) so the claim is not overstated.",
              "Corrects the barter story: credit and accounts came first (for example Mesopotamian records); barter appears mainly where money already existed.",
              "Gives one concrete example (Mesopotamian tablets, cigarettes in a POW camp, Yap stones, the Bank of England's 2014 explanation).",
              "About 120 to 180 words, plain English.",
            ],
            modelAnswer: md`"Half right on both, and the real story is more interesting. When the bank gives someone a loan, it does not take your salary and hand it over. It just types a new deposit into the borrower's account. That is how most money is created; the Bank of England published exactly this in 2014. Banks cannot do it without limit, because they need capital and borrowers who can repay, and the central bank sets the price through interest rates.

On the goats: that is Adam Smith's story, but historians have never found a society that ran on barter before money. In ancient Mesopotamia, temples kept accounts on clay tablets in silver units thousands of years before coins. People bought on credit and settled later. Barter shows up when money already exists but is missing, like in prisoner-of-war camps where cigarettes became money."`,
            explanation: md`Correct both myths, give one memorable example each, and keep the limits so you do not swap one oversimplification for another.`,
            concepts: ["pl20.bank-money", "pl20.barter-myth"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a 15-year-old cousin why a bank can fail even if all its loans are good, and what the central bank does about it.",
          keyPoints: [
            "Banks keep only a fraction of deposits as cash; the rest is lent out in loans that cannot be called back at once.",
            "If many depositors want their money at the same time (a run), the bank runs out of cash even though its loans are good.",
            "Fear spreads, so the run can make itself true.",
            "The central bank acts as lender of last resort: it lends to sound banks against good collateral, often at a penalty rate.",
            "That calms depositors because they know they can be paid, so the run stops.",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl20-l01-q1",
      type: "multi",
      prompt: "Which are the three classic functions of money? (Select all that apply.)",
      options: ["Medium of exchange", "Unit of account", "Store of value", "Source of interest income", "Measure of productivity"],
      answer: [0, 1, 2],
      explanation: md`The classic three. Interest is something some assets pay; productivity has nothing to do with the definition.`,
      concepts: ["pl20.money-functions"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl20-l01-q2",
      type: "mcq",
      prompt: "What is the main objection of anthropologists such as Caroline Humphrey and David Graeber to the barter origin story of money?",
      options: [
        "Barter is impossible in principle",
        "No society has been found that ran on barter before money; early records show credit and units of account first",
        "Money was invented by central banks",
        "Coins appeared before any form of credit",
      ],
      answer: 1,
      explanation: md`The objection is empirical: the barter economy of the story has never been found. Barter occurs, but mainly where money already exists and is scarce.`,
      concepts: ["pl20.barter-myth"],
      difficulty: 1,
    },
    {
      id: "pl20-l01-q3",
      type: "mcq",
      prompt: "According to the Bank of England's 2014 explanation, what happens when a commercial bank makes a new loan?",
      options: [
        "It transfers existing savers' deposits to the borrower",
        "It must first receive new reserves from the central bank",
        "It creates a new deposit in the borrower's account, increasing the money supply",
        "It prints banknotes",
      ],
      answer: 2,
      explanation: md`Loans create deposits. Repayment destroys them. Reserves are obtained afterwards as needed.`,
      concepts: ["pl20.bank-money"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl20-l01-q4",
      type: "numeric",
      prompt: md`In the textbook model with a reserve ratio of 12.5 %, what is the money multiplier?`,
      answer: 8,
      tolerance: { abs: 0.01 },
      explanation: md`$m = 1/r = 1/0.125 = 8$. Remember it is a ceiling under a fixed rule, not a forecast.`,
      concepts: ["pl20.bank-money"],
      difficulty: 1,
    },
    {
      id: "pl20-l01-q5",
      type: "mcq",
      prompt: "Bagehot's rule for a central bank in a banking panic is to lend...",
      options: [
        "only to banks that are insolvent, at a low rate",
        "freely, at a high rate, against good collateral",
        "nothing, so that banks learn discipline",
        "freely, at zero interest, without collateral",
      ],
      answer: 1,
      explanation: md`Freely to stop the panic; at a high rate so it is not used in normal times; against good collateral so it saves illiquid banks, not insolvent ones.`,
      concepts: ["pl20.central-bank"],
      difficulty: 2,
    },
    {
      id: "pl20-l01-q6",
      type: "order",
      prompt: "Put these in historical order, oldest first.",
      items: [
        "Mesopotamian temple accounts in silver and barley",
        "First coins in Lydia",
        "State paper money in Song China",
        "Bank of England founded",
        "Kuwaiti dinar introduced",
      ],
      explanation: md`About 3000 BCE, about 600 BCE, 1024, 1694, 1961. Credit and accounting came long before coins.`,
      concepts: ["pl20.barter-myth", "pl20.credit-money"],
      difficulty: 1,
    },
    {
      id: "pl20-l01-q7",
      type: "decision",
      prompt: md`A rumour spreads on social media that a medium-sized Kuwaiti bank has losses, and queues form at branches. The bank's loans are sound but it cannot turn them into cash quickly. What should the central bank do?`,
      options: [
        { text: "Lend to the bank against its good loans as collateral, at a penalty rate, and say so publicly.", score: 1, feedback: "Bagehot's rule: stop the panic by showing cash is available; the penalty rate and collateral protect the public." },
        { text: "Do nothing; a bank that faces a run must be weak.", score: 0, feedback: "A run can break a sound bank. Doing nothing lets fear decide." },
        { text: "Buy the bank outright with public money.", score: 0.2, feedback: "Far more than needed for a cash shortage, and it rewards shareholders for nothing." },
      ],
      explanation: md`The case is illiquidity, not insolvency, exactly what the lender of last resort exists for.`,
      concepts: ["pl20.central-bank", "pl20.bank-run"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl20-l01-f1", front: "The three functions of money", back: "Medium of exchange, unit of account, store of value.", concepts: ["pl20.money-functions"] },
    { id: "pl20-l01-f2", front: "Who told the barter origin story of money, and where?", back: "Adam Smith, The Wealth of Nations (1776), Book I, chapter 4.", concepts: ["pl20.barter-myth"] },
    { id: "pl20-l01-f3", front: "Main evidence against the barter origin story of money", back: "No pre-money barter economy has been found; Mesopotamian records show debts in silver and barley units long before coins.", concepts: ["pl20.barter-myth"] },
    { id: "pl20-l01-f4", front: "Where does barter actually appear, according to anthropologists?", back: "Where people already know money but cannot get it: prison camps, collapsing economies, sanctions.", concepts: ["pl20.barter-myth"] },
    { id: "pl20-l01-f5", front: "When a commercial bank makes a loan, where does the money come from?", back: "The bank creates a new deposit: loans create deposits (Bank of England, 2014).", concepts: ["pl20.bank-money"] },
    { id: "pl20-l01-f6", front: "Why is the textbook money multiplier (1/r) misleading?", back: "Lending is limited by demand, capital and the interest rate set by the central bank, not by a fixed multiple of reserves.", concepts: ["pl20.bank-money"] },
    { id: "pl20-l01-f7", front: "Why can a bank run break a bank whose loans are all good?", back: "The bank holds only a fraction of deposits as cash and cannot turn loans into cash quickly.", concepts: ["pl20.bank-run"] },
    { id: "pl20-l01-f8", front: "Bagehot's rule for a lender of last resort (1873)", back: "In a panic, lend freely, at a high rate, against good collateral.", concepts: ["pl20.central-bank"] },
    { id: "pl20-l01-f9", front: "Yap stone money illustrates which idea about money?", back: "Money as a shared ledger: ownership was agreed by the community even when the stone never moved.", concepts: ["pl20.credit-money"] },
    { id: "pl20-l01-f10", front: "Kuwait: dinar introduced, and central bank began work", back: "Dinar in 1961 (replacing the Gulf rupee); Central Bank of Kuwait began work in 1969.", concepts: ["pl20.central-bank"] },
    { id: "pl20-l01-f11", front: "In your projects, where does bank money creation show up?", back: "When a contractor draws on a bank credit line to pay suppliers, new deposits are created; credit growth follows public spending.", concepts: ["pl20.bank-money"] },
  ],
};

export default lesson;
