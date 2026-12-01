import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl05-l03",
  title: "Incentives and measures: Munger, Goodhart, Campbell and the cobra",
  summary:
    "People respond to what is rewarded, not to what is intended. Munger's warning about the power of incentives, Goodhart's law (and Strathern's famous phrasing of it), Campbell's law on social indicators, and the cobra effect (with its doubtful origin story and a better-documented case from Hanoi) give you the tools to design targets, contracts and KPIs that do not backfire.",
  minutes: 45,
  takeaway:
    "People optimise what you reward, not what you intend: once a number becomes a target it bends, so pay for verified outcomes, pair measures and keep judgement.",
  apply:
    "This week, pick one KPI, bonus or payment milestone you are responsible for and write down the cheapest way someone could move the number without moving the real goal. Add one paired measure or check that would make that gaming visible.",
  objectives: [
    "You can state Goodhart's original 1975 wording and Strathern's 1997 paraphrase, and say which is which.",
    "You can state Campbell's law and give a public-sector example.",
    "You can tell the cobra story honestly (uncertain) and the Hanoi rat bounty (documented).",
    "You can predict how a proposed KPI or bonus will be gamed and redesign it with paired measures, audits and judgement.",
    "You can quote Munger accurately and flag the quote that is only attributed to him.",
  ],
  concepts: [
    { id: "pl05.incentives", name: "The power of incentives (Munger)", description: "Behaviour follows what is actually rewarded and punished; before blaming character, check the incentive. Munger's lifelong lesson was that he still underestimated it.", competency: "pl-economics", related: ["pl05.goodhart", "pl05.cobra-effect"] },
    { id: "pl05.goodhart", name: "Goodhart's law", description: "A statistical regularity tends to collapse once it is used as a target for control; popularly, when a measure becomes a target it ceases to be a good measure (Strathern's phrasing).", competency: "pl-economics", related: ["pl05.campbell", "pl05.incentives"] },
    { id: "pl05.campbell", name: "Campbell's law", description: "The more a quantitative social indicator is used for decisions, the more it is subject to corruption pressures and the more it distorts the process it monitors.", competency: "pl-economics", related: ["pl05.goodhart"] },
    { id: "pl05.cobra-effect", name: "Cobra effect (perverse incentive)", description: "An incentive meant to reduce a problem rewards producing more of it, so the problem grows; named by Horst Siebert (2001) after a colonial Delhi anecdote of uncertain historical basis.", competency: "pl-economics", related: ["pl05.incentives", "pl05.goodhart"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why rewards bend behaviour, and measures bend with them",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`As a project manager you write KPIs, payment milestones, liquidated damages and performance guarantees into contracts; as a founder you will set targets, bonuses and equity vesting. Every one of these is an incentive, and every one will be optimised by the people it applies to, including in ways you did not intend. Knowing these four ideas is the difference between a contract that delivers MW on the grid and one that delivers paperwork.`,
        },
        {
          kind: "timeline",
          title: "Incentives backfiring: cases and the people who named them",
          events: [
            { year: 1902, label: "Hanoi rat-tail bounty", detail: "French colonial authorities pay per rat tail; rats are bred." },
            { year: 1975, label: "Goodhart's paper", detail: "Money-supply targets lose their meaning in Britain." },
            { year: 1976, label: "Campbell's law written; Lucas critique", detail: "Campbell's paper is published in 1979." },
            { year: 1995, label: "Munger's talk on human misjudgment" },
            { year: 1997, label: "Strathern's crisp phrasing", detail: "'When a measure becomes a target...'" },
            { year: 2000, label: "Day-care fine study", detail: "A fine for lateness increases lateness." },
            { year: 2001, label: "Siebert coins 'cobra effect'" },
            { year: 2016, label: "Wells Fargo fake accounts exposed" },
          ],
          caption: "The documented history starts with a colonial rat hunt; the theory arrives in the 1970s, during a decade of high inflation.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Charlie Munger?",
          md: md`**Who:** Charlie Munger (1924 to 2023) was an American lawyer and investor, for decades the vice-chairman of **Berkshire Hathaway**, the company run by **Warren Buffett**, one of the most successful investors of the twentieth century. Munger was famous for collecting "mental models" from many fields, which makes him a patron saint of the polymath idea.

**When and where:** his talk "The Psychology of Human Misjudgment" was given in 1995 and later printed in *Poor Charlie's Almanack* (2005), a collection of his speeches.

**Also named here:** **FedEx** is the American overnight parcel company whose planes fly into a central hub at night, where parcels are sorted between planes. **Uri Gneezy and Aldo Rustichini** are economists who ran their day-care experiment in Israel around 1998.

**Why it matters here:** Munger was not an academic; he learned the power of incentives by watching businesses succeed and fail for seventy years.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: The power of incentives (Munger)

| | |
|---|---|
| **Statement** | People do what they are rewarded for. When behaviour puzzles you, look at the incentive before you judge the person. |
| **Origin** | **Charlie Munger**, Warren Buffett's partner at Berkshire Hathaway, in his talk "The Psychology of Human Misjudgment" (1995, revised in *Poor Charlie's Almanack*, 2005). He put "reward and punishment superresponse tendency" first in his list of causes of misjudgment and said he had been in the top 5 % of his age cohort in understanding incentives and had still underestimated them all his life. |
| **Why it holds** | Rewards are concrete and immediate; intentions are abstract. People also rationalise what benefits them, so even honest people drift toward the incentive. |
| **Evidence** | **Solid in direction**: field studies across economics (piece rates raise output; commissions shift what salespeople sell). The size of the effect varies, and money can sometimes crowd out intrinsic motivation, as in Gneezy and Rustichini's Israeli day-care study (2000), where a small fine for late pick-up **increased** lateness. |
| **Limits** | Not everything is money: status, duty, pride and fear of shame are incentives too, and in Kuwait often stronger than pay. Over-incentivising can crowd out goodwill. |
| **Example** | Munger's FedEx story: the night shift moving parcels between planes was always late until it was paid per shift instead of per hour, so finishing early meant going home early. The problem vanished. |
| **Say it well** | "Before we blame the contractor, let's look at what the contract actually pays them for." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "The famous quote",
          md: md`"Show me the incentive and I will show you the outcome" is very widely attributed to Munger, but no primary source with that exact wording has been confirmed for this lesson. The documented line from his 1995 talk is the one about being in the top 5 % in understanding incentives and still underestimating them. Say "as Munger put it, roughly..." or check the text of *Poor Charlie's Almanack* before quoting it word for word.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was going on when Goodhart wrote?",
          md: md`**When and where:** Britain, 1975. After the oil shock of 1973 to 1974, when Arab oil producers cut supply and oil prices roughly quadrupled, inflation in Britain rose above 20 % a year. Governments and central banks were trying a new idea, associated with the American economist Milton Friedman: control inflation by targeting the growth of the **money supply**.

**Who:** **Charles Goodhart** (born 1936) is a British economist who was an adviser at the **Bank of England**, Britain's central bank. He noticed that as soon as the Bank targeted one measure of money, its link with inflation fell apart. He presented the point at a conference of the Reserve Bank of Australia.

**The other names:** **Marilyn Strathern** is a British anthropologist at Cambridge who, in 1997, wrote about British universities being ranked by audits and scores. **Wells Fargo** is one of the largest banks in the United States. **Donald T. Campbell** (1916 to 1996) was an American social psychologist who spent his career on how to evaluate government programmes. **Robert Lucas** (1937 to 2023) was a University of Chicago economist, Nobel prize 1995.

**Why it matters here:** the law was born in a real policy failure, not in a seminar.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Goodhart's law

| | |
|---|---|
| **Statement** | **Original (Goodhart, 1975):** "Any observed statistical regularity will tend to collapse once pressure is placed upon it for control purposes." **Popular (Strathern, 1997):** "When a measure becomes a target, it ceases to be a good measure." |
| **Origin** | **Charles Goodhart**, an economist advising the Bank of England, in a 1975 paper on UK monetary policy for a Reserve Bank of Australia conference: once the authorities targeted particular measures of money supply, the relationships between those measures and the economy broke down. The anthropologist **Marilyn Strathern** gave the crisp general form in a 1997 article on university audit. |
| **Why it holds** | A measure is useful because it correlates with what you care about. Once people are rewarded on the measure, they find the cheapest ways to move it, many of which do not move the real goal, and the correlation breaks. |
| **Evidence** | **Solid** as a pattern across monetary policy, public services, education and business; countless documented cases. It is a tendency, not a certainty: measures that are hard to game, or used for learning rather than reward, degrade less. |
| **Limits** | It does not mean "never measure". Measures used to learn, combined with others and with judgement, still work. It is a warning about how you use them. |
| **Example** | Wells Fargo (exposed in 2016): aggressive targets for products per customer led employees to open about two million accounts customers had not authorised (later estimated at up to 3.5 million). In 2016 the bank agreed to pay USD 185 million in penalties to US regulators and the Los Angeles City Attorney. |
| **Say it well** | "If we pay on that number, they'll hit the number. The question is whether they'll hit what we actually want." |

### Idea 3: Campbell's law

| | |
|---|---|
| **Statement** | "The more any quantitative social indicator is used for social decision-making, the more subject it will be to corruption pressures and the more apt it will be to distort and corrupt the social processes it was intended to monitor." |
| **Origin** | **Donald T. Campbell**, an American social psychologist and methodologist, in "Assessing the impact of planned social change" (written 1976, published 1979). |
| **Why it holds** | Same mechanism as Goodhart, plus a second one: the indicator does not just stop measuring well, it **changes the activity** (teaching to the test narrows what is taught). |
| **Evidence** | **Solid**: standardised testing (teaching to the test, documented cheating scandals), crime statistics (reclassification of offences), hospital waiting-time targets. Campbell was a strong supporter of measurement; his point was about the pressure, not against data. |
| **Limits** | Weaker for indicators that are audited independently, hard to manipulate, or not tied to rewards. |
| **Example** | A ministry tracks "number of tenders issued per year". Departments split one large tender into several small ones; the number rises while the real goal (MW delivered) does not. |
| **Say it well** | "Once a number decides budgets, people start working for the number." |

Goodhart came from monetary economics and Campbell from social science, and they reached the same point independently. The economist Robert Lucas made a related argument in 1976 (the **Lucas critique**): relationships estimated under one policy change when the policy changes, because people adapt.`,
        },
        {
          kind: "flow",
          title: "How a good measure decays",
          steps: [
            { label: "A useful indicator", detail: "Correlates with the real goal" },
            { label: "It becomes a target", detail: "Pay, ranking or budget depends on it" },
            { label: "People optimise the number", detail: "Cheapest ways first, often not the goal" },
            { label: "Correlation breaks", detail: "The number rises, the goal does not" },
            { label: "The process distorts", detail: "Effort moves to what is counted" },
          ],
          caption: "Goodhart describes steps 3 and 4; Campbell adds step 5. Prevention: pair measures, audit, rotate, keep judgement in the loop.",
        },
        {
          kind: "explain",
          prompt: "Why does a measure that tracked the goal well for years stop tracking it once pay or budgets depend on it?",
          answer: "Before it was a target, the measure moved only when the underlying work moved, so it was a fair signal. Once people are rewarded on it, they look for the cheapest ways to move the number, and many of those (splitting tenders, closing items on paper) do not move the real goal. The link between number and goal was a correlation, and the reward breaks it. Campbell adds that the work itself then bends towards whatever is counted.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "British rule in India, and the cobra story",
          md: md`**When and where:** from the mid-eighteenth century the British **East India Company**, a trading company with its own army, conquered much of India. After a large uprising in 1857, the British Crown took direct control in 1858. This period of direct rule, the **British Raj**, lasted until 1947, when India and Pakistan became independent. Delhi became the capital of British India in 1911.

**What was going on:** colonial officials governed a vast country with a small staff, so they often used simple payments and rules, such as bounties for killing dangerous animals, which they could not easily check on the ground.

**The story:** officials in Delhi supposedly paid for every dead cobra; people bred cobras to claim the money. No dated record has been found, which is why the lesson calls it a parable.

**Who named it:** **Horst Siebert** (1938 to 2009) was a German economist who led the Kiel Institute for the World Economy.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "French colonial Hanoi and the rat hunt",
          md: md`**When and where:** France conquered Vietnam step by step between 1858 and the 1880s and in 1887 joined it with Cambodia (and later Laos) into **French Indochina**. In 1902 **Hanoi**, in the north of Vietnam, became the capital of the colony.

**What was going on:** the French built a modern European quarter in Hanoi with wide boulevards and, importantly, sewers. The sewers turned out to be ideal homes for rats. At the time, a deadly plague pandemic was spreading from southern China through Asian port cities, and rats were known to be linked to it, so the authorities were alarmed.

**The bounty:** officials paid Vietnamese rat-catchers, and then the public, per rat killed, asking only for the tail as proof. Tailless rats began to appear in the city.

**Who documented it:** **Michael G. Vann**, an American historian of colonial Vietnam, reconstructed the episode from French colonial archives (2003).`,
        },
        {
          kind: "md",
          md: md`### Idea 4: The cobra effect

| | |
|---|---|
| **Statement** | An incentive designed to reduce a problem can reward creating more of it, so the problem gets worse. |
| **Origin** | The term was coined by the German economist **Horst Siebert** in his book *Der Kobra-Effekt* (2001). The story: in colonial Delhi, the British paid a bounty for dead cobras; people bred cobras for the bounty; when the bounty was cancelled, they released them, and there were more cobras than before. |
| **Why it holds** | The reward was for the **evidence** (a dead cobra), not the **outcome** (fewer cobras). Whenever evidence is cheaper to produce than the outcome, people produce evidence. |
| **Evidence** | **The term is useful; the Delhi story is doubtful.** No reliable primary record of the cobra bounty has been found, so treat it as a parable. A **documented** case exists: in **Hanoi in 1902**, the French colonial administration paid a bounty per rat tail; people cut off tails and released the rats to breed, and rat farms were reported. The historian Michael Vann documented the episode (2003). |
| **Limits** | Not every bounty backfires: if the outcome itself can be measured and verified (and producing the problem is costly or impossible), bounties can work. |
| **Example** | Paying a contractor per defect fixed, with no check on how defects arise, rewards creating defects; paying a team per bug found can encourage logging trivial bugs. |
| **Say it well** | "Careful, that's a cobra effect: we'd be paying for the thing we want less of." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Check before quoting dates and figures",
          md: md`The Wells Fargo figures (about 2 million accounts in 2016, up to 3.5 million in a 2017 review, USD 185 million in fines) and the Hanoi details come from well-known reporting and historical research, not from a source checked for this lesson. For a talk or written piece, confirm them against the US Consumer Financial Protection Bureau's 2016 announcement and Vann's article.`,
        },
        {
          kind: "explain",
          prompt: "Why did paying per rat tail in Hanoi fail to reduce the number of rats, and what should the authorities have paid for instead?",
          answer: "The bounty rewarded the evidence (a tail), which was cheaper to produce than the outcome (fewer rats): cutting a tail and releasing the rat let it keep breeding and producing more tails, and breeding rats became a business. A better design pays for something tied to the outcome and hard to fake, such as a falling rat count in monitored areas or sealed sewer sections, and checks it independently.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking a KPI apart before it backfires",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A KPI for punch-list closure",
          given: md`Illustrative. A contract amendment proposes that the EPC contractor earns a bonus of KWD 20,000 per quarter if at least 90 % of punch-list items are closed within 30 days of being logged.`,
          steps: [
            { md: md`**What is the real goal?** A plant that is safe, complete and performs as designed, with defects fixed properly and quickly.` },
            { md: md`**Cheapest ways to move the number (red-team it):** (1) split one complex item into many trivial ones that close fast; (2) close items on paper and reopen them as new items; (3) discourage your engineers from logging items, or argue about what counts; (4) apply quick temporary fixes.` },
            { md: md`**Which are cobra-like?** Splitting and reopening produce more "items" without more fixing: you would be paying for evidence, not outcomes.` },
            { md: md`**Redesign with paired measures:** keep closure time, but add (a) a **reopen rate** (items reopened within 90 days count against the bonus); (b) an **independent sample audit** (your engineer verifies 10 % of closures on site); (c) an **outcome measure** (plant availability or performance ratio over the quarter); (d) logging controlled by the employer, not the contractor.` },
            { md: md`**Keep judgement:** state that the bonus is assessed by the employer's engineer using these measures, so pure number-gaming is visible and contestable.` },
          ],
          result: md`A single number invites Goodhart. A small set of measures that pull against each other (speed and quality, counts and outcomes), plus independent checks and judgement, is much harder to game cheaply.`,
        },
        {
          kind: "md",
          md: md`### Five design rules against Goodhart

| Rule | Why it works | Example |
|---|---|---|
| **Pair measures that pull in opposite directions** | Gaming one worsens the other | Closure time plus reopen rate |
| **Reward outcomes where you can verify them** | Evidence is cheaper to fake than outcomes | Availability, not inspection counts |
| **Audit a random sample** | Makes faking costly in expectation | 10 % site verification |
| **Keep some judgement** | A human sees what the number misses | Employer's engineer signs off |
| **Review and rotate** | Gaming takes time to learn | Revisit KPIs each year |

The deterrence arithmetic: faking is unattractive when the expected penalty exceeds the gain, that is when (probability of being caught) × (penalty) > (gain from faking).`,
        },
      ],
    },
    {
      layer: "field",
      title: "Contracts, teams, startups and family",
      blocks: [
        {
          kind: "md",
          md: md`### Where you will meet these ideas

| Setting | The incentive | The likely distortion | Better design |
|---|---|---|---|
| EPC contract | Milestone payment on "mechanical completion" | Completion declared with defects outstanding | Milestone tied to tests passed and punch list below a threshold |
| O&M contract | Paid per cleaning cycle | More cycles than needed, poor quality cleaning | Pay on measured soiling loss or performance ratio, with audits |
| Ministry department | Ranked on tenders issued | Tenders split, quality falls | Track MW delivered and on-time milestones too |
| Your startup team | Sales bonus on signed contracts | Deals signed that never deploy | Pay part on go-live or first-year revenue |
| A venture's metrics | Investors ask for user growth | Vanity sign-ups | Report active usage and retention alongside |
| Family | Paying children per good grade | Studying for the test, not learning; avoiding hard subjects | Praise effort and reading; reward the habit, not the score |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **One number to rule them all.** A single KPI is the easiest to game.
- **Assuming bad faith.** Most gaming is honest people responding to the rules you wrote. Fix the rules before blaming people.
- **Removing all measurement.** Goodhart is a warning about using measures, not a reason to fly blind.
- **Ignoring non-money incentives.** Status, face, avoiding blame and the approval of a superior often drive behaviour in a ministry more than pay.
- **Telling the cobra story as fact.** Call it a parable and use Hanoi if you need a documented case.`,
        },
        {
          kind: "ask",
          title: "Questions to ask about any target or bonus",
          items: [
            "What is the real goal behind this number?",
            "What is the cheapest way someone could move this number without moving the goal?",
            "Are we paying for evidence or for the outcome?",
            "Which second measure would get worse if someone gamed this one?",
            "Who checks, how often, and with what sample?",
            "What happens when we stop paying for it (the cobra release)?",
          ],
        },
        { kind: "scenario", scenario: "pl05-s1" },
        {
          kind: "question",
          question: {
            id: "pl05-l03-p1",
            type: "short",
            prompt: md`Your department proposes paying the O&M contractor of a government PV plant a monthly bonus "per module-cleaning cycle completed". In about 90 seconds of speech, explain to the committee why this could backfire, using Goodhart's law or the cobra effect by name once and naturally, and propose a better incentive with at least two paired measures and one check.`,
            rubric: [
              "Identifies the real goal (energy delivered or soiling loss avoided at reasonable cost, water use), not cleaning activity.",
              "Explains the specific distortion: paying per cycle rewards more cycles, not cleaner modules or more energy, and invites poor-quality cycles.",
              "Uses Goodhart or the cobra effect accurately, once, without lecturing.",
              "Proposes an outcome-based measure (soiling loss, performance ratio, energy yield) paired with a cost or resource measure (water, cycles) so that gaming one worsens the other.",
              "Includes an independent check (reference cells or soiling sensors, random site audit) and keeps the employer's judgement.",
              "Constructive tone: supports the committee's aim of a clean, productive plant.",
            ],
            modelAnswer: md`"I fully support linking the bonus to cleaning, because soiling is our biggest controllable loss. My worry is paying per cycle: that rewards the contractor for cleaning more often, not for the panels being cleaner or the plant producing more. It's the classic Goodhart problem: once the count is the target, the count goes up and the energy may not. I'd suggest we pay on the result instead: a bonus when the measured soiling loss, from the soiling sensors or reference cells, stays below an agreed level each month, and a deduction if water use per cleaning exceeds the plan. That way, cleaning too often costs them water and cleaning too little costs them the bonus. Our engineer would audit a random sample of rows each month, and the final sign-off stays with us."`,
            explanation: md`The best answers start from the goal, show precisely how the proposed rule rewards activity rather than results, and replace it with paired outcome and resource measures plus an independent check.`,
            concepts: ["pl05.goodhart", "pl05.cobra-effect", "pl05.incentives"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl05-r5", "pl05-r6", "pl05-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl05-l03-q1",
      type: "mcq",
      prompt: "Who wrote 'When a measure becomes a target, it ceases to be a good measure'?",
      options: [
        "Charles Goodhart, in his 1975 paper",
        "Marilyn Strathern, paraphrasing Goodhart in 1997",
        "Donald Campbell, in 1979",
        "Charlie Munger, in 1995",
      ],
      answer: 1,
      explanation: md`Goodhart's 1975 wording was about statistical regularities collapsing under control pressure. The crisp popular form is Strathern's 1997 paraphrase.`,
      concepts: ["pl05.goodhart"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l03-q2",
      type: "mcq",
      prompt: "What does Campbell's law add to Goodhart's law?",
      options: [
        "That measures should never be used",
        "That under pressure the indicator not only loses meaning but distorts the very process it monitors",
        "That only monetary measures are affected",
        "That gaming is always fraud",
      ],
      answer: 1,
      explanation: md`Campbell stresses corruption pressure and distortion of the social process (teaching to the test), not just the loss of the statistical relationship.`,
      concepts: ["pl05.campbell", "pl05.goodhart"],
      difficulty: 2,
    },
    {
      id: "pl05-l03-q3",
      type: "multi",
      prompt: "Which statements about the cobra effect are accurate? (Select all that apply.)",
      options: [
        "The term was coined by Horst Siebert in 2001.",
        "The colonial Delhi cobra bounty is well documented in archives.",
        "A rat-tail bounty in Hanoi in 1902 is a documented case of the same mechanism.",
        "The mechanism is paying for evidence of the problem rather than for the outcome.",
        "It shows that bounties can never work.",
      ],
      answer: [0, 2, 3],
      explanation: md`The Delhi story lacks a reliable primary source; Hanoi is documented (Vann, 2003). Bounties can work when the outcome itself is verified.`,
      concepts: ["pl05.cobra-effect"],
      difficulty: 2,
    },
    {
      id: "pl05-l03-q4",
      type: "numeric",
      prompt: "A contractor gains KWD 40 by faking one inspection record. Each record has a 10 % chance of being audited, and a faked record found in audit costs a KWD 500 penalty. What is the expected net gain (KWD) from faking one record? (negative means faking does not pay)",
      answer: -10,
      tolerance: { abs: 0.5 },
      unit: "KWD",
      explanation: md`Expected gain $= 40 - 0.10 \times 500 = 40 - 50 = -10$ KWD. Deterrence works when probability times penalty exceeds the gain. Audit only 5 % and it becomes $+15$.`,
      concepts: ["pl05.incentives", "pl05.goodhart"],
      difficulty: 2,
    },
    {
      id: "pl05-l03-q5",
      type: "decision",
      prompt: "Your startup's investors want monthly reports on 'new sign-ups'. A team member suggests a free giveaway that would triple sign-ups this month. What do you do?",
      options: [
        { text: "Run it: investors asked for sign-ups.", score: 0.1, feedback: "Textbook Goodhart: the number triples, the business does not, and investors will discover it when retention collapses." },
        { text: "Report sign-ups together with active users and retention, and run the giveaway only if it is a real acquisition test you would report honestly.", score: 1, feedback: "Pairing measures and being transparent keeps the number meaningful and protects your credibility." },
        { text: "Stop reporting numbers to investors.", score: 0.2, feedback: "Removing measurement destroys trust; the fix is better measures, not none." },
      ],
      explanation: md`Report measures that pull against each other (acquisition and retention) so that no single number can be pumped.`,
      concepts: ["pl05.goodhart", "pl05.incentives"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl05-l03-q6",
      type: "order",
      prompt: "Order the stages of measure decay described by Goodhart and Campbell.",
      items: [
        "An indicator correlates with the real goal",
        "The indicator becomes a target with rewards attached",
        "People find the cheapest ways to move the number",
        "The number and the goal diverge",
        "Effort and the process itself distort toward what is counted",
      ],
      explanation: md`Correlation, target, optimisation, divergence (Goodhart), then distortion of the process (Campbell).`,
      concepts: ["pl05.goodhart", "pl05.campbell"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl05-l03-f1", front: "Goodhart's law: original wording (1975)", back: "'Any observed statistical regularity will tend to collapse once pressure is placed upon it for control purposes.'", concepts: ["pl05.goodhart"] },
    { id: "pl05-l03-f2", front: "Goodhart's law: popular wording", back: "'When a measure becomes a target, it ceases to be a good measure' (Marilyn Strathern, 1997).", concepts: ["pl05.goodhart"] },
    { id: "pl05-l03-f3", front: "Campbell's law (1976, published 1979)", back: "The more a quantitative social indicator is used for decisions, the more it is corrupted and the more it distorts the process it monitors.", concepts: ["pl05.campbell"] },
    { id: "pl05-l03-f4", front: "Cobra effect: who named it?", back: "Horst Siebert, Der Kobra-Effekt (2001). The Delhi story is a parable without solid records.", concepts: ["pl05.cobra-effect"] },
    { id: "pl05-l03-f5", front: "Documented cobra-effect case", back: "Hanoi, 1902: a bounty per rat tail led people to cut tails and release rats (historian Michael Vann).", concepts: ["pl05.cobra-effect"] },
    { id: "pl05-l03-f6", front: "Munger's FedEx story", back: "Night shift paid per hour was always late; paid per shift, it finished early and the problem vanished.", concepts: ["pl05.incentives"] },
    { id: "pl05-l03-f7", front: "Munger on incentives (1995)", back: "He was in the top 5 % of his cohort in understanding incentives and still underestimated them all his life.", concepts: ["pl05.incentives"] },
    { id: "pl05-l03-f8", front: "Israeli day-care fine (Gneezy and Rustichini, 2000)", back: "A small fine for late pick-up increased lateness: the fine turned a moral obligation into a price.", concepts: ["pl05.incentives"] },
    { id: "pl05-l03-f9", front: "Deterrence condition", back: "Faking does not pay when probability of detection × penalty > gain from faking.", concepts: ["pl05.incentives"] },
    { id: "pl05-l03-f10", front: "Single best design defence against Goodhart's law", back: "Pair measures that pull against each other, so gaming one makes the other worse (for example closure time plus reopen rate).", concepts: ["pl05.goodhart"] },
    { id: "pl05-l03-f12", front: "Cobra effect: why does paying for evidence backfire?", back: "Evidence (a tail, a dead snake, a closed ticket) is cheaper to produce than the outcome, so people produce evidence, sometimes by creating more of the problem.", concepts: ["pl05.cobra-effect"] },
    { id: "pl05-l03-f13", front: "When can a bounty work despite the cobra effect?", back: "When the outcome itself is measured and verified independently, and creating more of the problem is costly or impossible.", concepts: ["pl05.cobra-effect"] },
    { id: "pl05-l03-f14", front: "At the ministry: what is the cobra-effect risk of paying an O&M contractor per cleaning cycle?", back: "You pay for activity, so cycles multiply (and water use with them) without cleaner modules or more energy. Pay on measured soiling loss instead.", concepts: ["pl05.cobra-effect", "pl05.goodhart"] },
    { id: "pl05-l03-f11", front: "Say it well: incentives", back: "'Before we blame the contractor, let's look at what the contract actually pays them for.'", concepts: ["pl05.incentives"] },
  ],
  scenarios: [
    {
      id: "pl05-s1",
      title: "The cleaning bonus",
      context: md`Illustrative. You are the project manager for a government PV plant in its first year of operation. Energy yield is below the guaranteed level and dust is the main suspect. Your director wants a quick fix in the O&M contract.`,
      start: "a",
      nodes: {
        a: {
          md: md`The director says: "Let's pay the O&M contractor a bonus of KWD 300 for every full cleaning cycle above the contractual minimum. More cleaning, more energy." What do you say?`,
          choices: [
            { text: "Agree: more cleaning must help.", next: "b", score: 2, feedback: "You reward activity, not results. The contractor will clean more often, whether or not the plant needs it." },
            { text: "Support the aim, but suggest paying on measured soiling loss or performance ratio instead of cycles, with water use as a second measure.", next: "c", score: 10, feedback: "You protect the director's goal and remove the Goodhart trap." },
            { text: "Say bonuses never work and propose doing nothing.", next: "d", score: 1, feedback: "Unhelpful and untrue. Incentives work; the question is what they reward." },
          ],
        },
        b: {
          md: md`Three months later, cleaning cycles have doubled and water use with them, but the energy gain is small: several cycles were quick dry passes on rows that were already clean. The contractor has earned the bonus every month. What now?`,
          choices: [
            { text: "Accuse the contractor of fraud.", score: 2, feedback: "They followed the rules you wrote. Fix the rule; keep the relationship." },
            { text: "Propose an amendment: the bonus moves to measured soiling loss below a threshold, with water per cycle capped and a monthly random audit of rows.", score: 8, feedback: "Good recovery. Next time red-team the incentive before signing it." },
          ],
        },
        c: {
          md: md`The director likes the idea but asks: "How do we measure soiling loss without a dispute every month?"`,
          choices: [
            { text: "Use the plant's soiling sensors or clean reference cells compared with soiled ones, agree the method in the contract, and add a random monthly site audit by our engineer.", score: 10, feedback: "A pre-agreed, independent measurement method plus audit is what makes an outcome incentive work." },
            { text: "Ask the contractor to report soiling loss themselves.", score: 3, feedback: "Self-reporting by the party paid on the number is the weakest check of all." },
          ],
        },
        d: {
          md: md`The director is annoyed and goes ahead with the per-cycle bonus anyway. You have lost the chance to shape it. What could you have said instead?`,
          choices: [
            { text: "That the aim is right, and that paying for measured results rather than cleaning cycles would get the energy he wants.", score: 6, feedback: "Yes: support the goal, redirect the mechanism." },
          ],
        },
      },
      concepts: ["pl05.goodhart", "pl05.incentives", "pl05.cobra-effect"],
    },
  ],
};

export default lesson;
