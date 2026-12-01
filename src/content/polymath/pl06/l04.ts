import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl06-l04",
  title: "Negotiation and strategy: BATNA, the bargaining zone and Sun Tzu",
  summary:
    "Game theory at the negotiating table: your BATNA and its expected value, reservation prices and the zone of possible agreement, interests versus positions, the Nash bargaining solution (split the surplus), and Sun Tzu's Art of War as a vocabulary for strategy, used with care.",
  minutes: 50,
  takeaway: "Your power in a negotiation comes from your alternative: know your BATNA and theirs, trade on interests to grow the deal, aim for a fair split, and leave the other side a dignified way out.",
  apply: "Before your next negotiation this week (a contractor claim, a price, a family arrangement), spend 20 minutes writing your BATNA, their BATNA, the ZOPA and two interests behind their position. Afterwards, compare the result with your written walk-away point.",
  objectives: [
    "You can work out your BATNA and its expected value, and theirs, before a negotiation.",
    "You can find the zone of possible agreement from two reservation prices and predict a fair split.",
    "You can move a negotiation from positions to interests and create value before dividing it.",
    "You can use a few Sun Tzu lines accurately, with their source, and avoid the fake quotes.",
  ],
  concepts: [
    { id: "pl06.batna", name: "BATNA", description: "Best Alternative To a Negotiated Agreement (Fisher and Ury, 1981): what you will do if this negotiation fails. It sets your walk-away point and is the main source of negotiating power.", competency: "pl-strategy", related: ["pl06.zopa", "fc04.batna-zopa", "m13.batna-zopa"] },
    { id: "pl06.zopa", name: "Reservation price and ZOPA", description: "Your reservation price is the worst deal you would accept, set by your BATNA. The zone of possible agreement is the overlap between both sides' reservation prices; if there is no overlap, no deal is rational.", competency: "pl-strategy", related: ["pl06.batna", "pl06.nash-bargaining"] },
    { id: "pl06.interests-positions", name: "Interests, not positions", description: "A position is what someone demands; an interest is why. Negotiating on interests reveals trades that make both sides better off (Fisher and Ury).", competency: "pl-strategy", related: ["pl06.zero-sum", "pl06.batna"] },
    { id: "pl06.nash-bargaining", name: "Nash bargaining solution", description: "Nash (1950): with symmetric bargaining power, each side gets its disagreement payoff plus half the surplus; in a price negotiation, the midpoint of the two reservation prices.", competency: "pl-strategy", related: ["pl06.zopa", "pl06.nash-equilibrium"] },
    { id: "pl06.sun-tzu", name: "Sun Tzu's strategy vocabulary", description: "The Art of War, a Chinese text traditionally attributed to Sun Tzu: win without fighting, attack the plan before the army, know the enemy and yourself, leave a surrounded enemy a way out.", competency: "pl-strategy", related: ["pl06.credible-commitment"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Where negotiating power comes from",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You negotiate all the time: contractor claims and variations at the ministry, your own salary and role, terms with investors and partners in a venture, even a car or a family arrangement. Most people walk in with a number and a mood. Walking in with your BATNA, theirs, and the bargaining zone written down is the single biggest improvement you can make, and Sun Tzu gives you a few lines that make the point memorably when you say them well.`,
        },
        {
          kind: "timeline",
          title: "From Sun Tzu to Getting to Yes",
          events: [
            { year: -500, label: "Sun Tzu in the state of Wu", detail: "Traditional date (about 500 BCE) for the general to whom The Art of War is attributed; the text itself is probably later." },
            { year: -221, label: "Qin unifies China", detail: "The Warring States period ends when the state of Qin conquers its rivals." },
            { year: 1910, label: "Giles's translation", detail: "Lionel Giles publishes the standard English translation of The Art of War." },
            { year: 1950, label: "Nash's bargaining problem", detail: "Nash shows that a fair split under simple axioms gives each side half the surplus." },
            { year: 1979, label: "Harvard Negotiation Project", detail: "Roger Fisher and William Ury found the project at Harvard." },
            { year: 1981, label: "Getting to Yes", detail: "BATNA and interest-based negotiation reach a mass audience." },
            { year: 1982, label: "Raiffa and Rubinstein", detail: "Raiffa's The Art and Science of Negotiation; Rubinstein shows that patience wins in alternating offers." },
          ],
          caption: "Two and a half thousand years separate the oldest and newest ideas in this lesson; the newest ones put numbers on what the oldest put in aphorisms.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Roger Fisher and William Ury?",
          md: md`**Roger Fisher** (1922 to 2012) was an American lawyer and professor at Harvard Law School. He served as a weather reconnaissance officer in the US air forces during the Second World War and afterwards worked in Paris on the **Marshall Plan** (lesson 3) before turning to law, and he spent his career asking how conflicts could be settled without violence. **William Ury** (born 1953) is an American anthropologist who studied how disputes are handled in different cultures. In 1979, at a time when the Cold War, conflicts in the Middle East and bitter labour disputes made negotiation a pressing subject, they founded the **Harvard Negotiation Project** at Harvard University. Their short book *Getting to Yes* (1981) uses cases such as the 1978 **Camp David** talks, where American mediators helped Egypt and Israel agree a framework for peace, and became one of the best-selling books on negotiation ever written.`,
        },
        {
          kind: "md",
          md: md`### 1. BATNA

**Statement to memorise:** your **BATNA** (Best Alternative To a Negotiated Agreement) is what you will do if this deal fails; never accept less than it, and **improve it before you negotiate**.

- **Origin:** Roger Fisher and William Ury of the Harvard Negotiation Project, *Getting to Yes* (1981; later editions with Bruce Patton).
- **Why it holds:** a deal is worth taking only if it beats your next best option. The better your alternative, the more credibly you can walk away, so the other side must offer more. The other side's BATNA limits what they will accept.
- **Evidence strength:** solid as logic: it is a decision rule more than an empirical claim. Negotiation experiments are consistent with it, and with a related finding that the first offer acts as an anchor (Galinsky and Mussweiler, 2001).
- **Limits:** when the alternative is uncertain, use its **expected value** (and your attitude to risk). Overestimating your BATNA makes you walk away from good deals. Relationships matter too: in a repeated game, a deal slightly below BATNA can be worth it for the future.
- **Example:** before negotiating a contractor's claim, the ministry's BATNA might be to send it to dispute resolution under the contract; its value depends on the chances, the costs and the time.
- **Say it well:** "Before we go in, let's be honest about what we'll do if this doesn't work out, because that's our real floor."`,
        },
        { kind: "equation", formula: "pl06-expected-batna" },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Howard Raiffa?",
          md: md`**Howard Raiffa** (1924 to 2016) was an American mathematician at Harvard who helped create **decision analysis**, the discipline of choosing well under uncertainty with tools such as decision trees and expected values. During the Cold War he was the first director (1972 to 1975) of the **International Institute for Applied Systems Analysis** (IIASA) near Vienna, set up so that scientists from the United States, the Soviet Union and other countries could work together on shared problems such as energy: a rare bridge between the two blocs. He later cofounded Harvard's Program on Negotiation. His 1982 book brought numbers (reservation prices, the bargaining zone, expected values) into negotiation teaching, which is why BATNA work today often looks like a small decision analysis.`,
        },
        {
          kind: "md",
          md: md`### 2. Reservation price and ZOPA

**Statement to memorise:** your **reservation price** is the worst deal you would accept; the **ZOPA** (zone of possible agreement) is where both sides' reservation prices overlap.

- **Origin:** the analysis of reservation prices and the bargaining zone was set out by Howard Raiffa in *The Art and Science of Negotiation* (Harvard University Press, 1982); "ZOPA" is now standard in negotiation teaching.
- **Why it holds:** a seller will not go below their reservation price and a buyer will not go above theirs. Any price between the two makes both better off than walking away; outside it, at least one side prefers no deal.
- **Evidence strength:** solid as logic. The hard part is that each side hides its reservation price, so the ZOPA is estimated, not known.
- **Limits:** with several issues (price, schedule, scope, warranty), the zone is not a line but a space, and trades across issues can create a ZOPA where a single-issue one did not exist.
- **Example:** you will sell your car for no less than KWD 4,200 (a dealer has offered that); the buyer will pay up to 5,000 (a similar car costs that at a showroom). The ZOPA is 4,200 to 5,000.
- **Say it well:** "There's clearly a range that works for both of us; let's find where in it is fair."

### 3. Interests, not positions

**Statement to memorise:** a **position** is what someone demands; an **interest** is *why*; negotiate on interests to find trades that make both sides better off.

- **Origin:** Fisher and Ury (1981), one of their four principles: separate the people from the problem; focus on interests, not positions; invent options for mutual gain; insist on objective criteria.
- **Why it holds:** two positions often conflict when the interests behind them do not. If the contractor demands more money but really needs cash flow, an earlier payment may cost the ministry little and be worth a lot to them. This turns a zero-sum fight into a positive-sum trade (lesson 1).
- **Evidence strength:** solid as practice and widely taught; the empirical support is mostly case-based and experimental (integrative bargaining research), and the idea is uncontroversial.
- **Limits:** some disputes really are about one number. Interests can be hidden on purpose. Public procurement rules constrain what can be traded.
- **Example:** Fisher and Ury's story of two people quarrelling over an orange: one wanted the juice, the other the peel for a cake.
- **Say it well:** "Help me understand what matters most to you here, because there might be a way to get you that without either of us giving up what we need."`,
        },
        {
          kind: "explain",
          prompt: "Why does improving your BATNA before a negotiation change the deal you get, even if you never use the alternative?",
          answer: "Your BATNA sets your reservation price: you will not accept anything worse. A better alternative raises that floor and makes your readiness to walk away credible, so the other side must offer more to close. The alternative works by changing what both sides expect, not by being used. That is why a second quote or a fallback plan is worth getting before the meeting.",
        },
        {
          kind: "md",
          md: md`### 4. The Nash bargaining solution

**Statement to memorise:** with equal bargaining power, each side gets what it would get without a deal **plus half of the surplus**; in a price negotiation, that is the **midpoint of the ZOPA**.

- **Origin:** John Nash, "The Bargaining Problem" (*Econometrica*, 1950): the unique split satisfying a few reasonable fairness axioms maximises the product of each side's gain over its disagreement point. Ariel Rubinstein (1982) showed that in alternating-offer bargaining the more **patient** side gets a larger share.
- **Why it holds:** each side's gain is measured from its BATNA. The surplus is what the deal creates beyond both BATNAs; with symmetric power and patience, the natural focal point is to split it equally.
- **Evidence strength:** solid as theory; the midpoint is a common outcome and a strong focal point in experiments, but real splits shift with patience, information, deadlines and perceived fairness.
- **Limits:** unequal power, impatience (a deadline, cash pressure) or better information on one side moves the split away from the middle. It also assumes you know both reservation prices.
- **Example:** in the car sale, the Nash split is $(4{,}200 + 5{,}000)/2 = 4{,}600$ KWD.
- **Say it well:** "We both gain from doing this; it seems fair to split what we gain."`,
        },
        { kind: "equation", formula: "pl06-nash-bargaining" },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Sun Tzu, and what was the Warring States period?",
          md: md`In the first millennium BCE, **China** was not one empire. The **Zhou** kings had lost real power and their lands broke into rival states. Historians call 771 to 476 BCE the **Spring and Autumn period** and 475 to 221 BCE the **Warring States period**, when seven large states fought almost constantly with huge armies, until the state of **Qin** conquered the rest in 221 BCE and unified China. It was also the age of Confucius (died 479 BCE), when Chinese thinkers argued about how to govern. **Sun Tzu** ("Master Sun") is said to have been a general serving the king of **Wu**, a state on the lower Yangtze River, around 500 BCE, but little about him can be confirmed, and the text attributed to him was probably compiled later, during the Warring States period. **Lionel Giles** (1875 to 1958), a British scholar at the British Museum, published the classic English translation in 1910.`,
        },
        {
          kind: "md",
          md: md`### 5. Sun Tzu: a vocabulary for strategy

**Statement to memorise:** the best victory is the one you win **without fighting**: attack the plan before the army, know the other side and yourself, and leave a cornered opponent a way out.

- **Origin:** *The Art of War*, a Chinese military text traditionally attributed to Sun Tzu (Sun Wu), said to have served the state of Wu around the late 6th century BCE. Modern scholars date the text to the Warring States period (roughly the 5th to 3rd centuries BCE) and doubt that one author wrote it. The standard public-domain English translation is Lionel Giles (1910).
- **Why it holds:** it reads as early strategic thinking that game theory later formalised: conflict is costly for both sides (fighting is often negative-sum), information is decisive, and an opponent with no way out fights hardest.
- **Evidence strength:** a classic text, not an empirical theory; widely **misquoted**. Many "Sun Tzu quotes" online are not in the text. Use lines you can find in a full translation, such as these from Giles:
  - "All warfare is based on deception." (chapter I)
  - "Supreme excellence consists in breaking the enemy's resistance without fighting." (chapter III)
  - "If you know the enemy and know yourself, you need not fear the result of a hundred battles." (chapter III)
  - "When you surround an army, leave an outlet free. Do not press a desperate foe too hard." (chapter VII)
- **Limits:** it is about war. In a ministry or a negotiation, the other side is usually a long-term partner, not an enemy; "deception" in particular does not translate into a repeated professional relationship.
- **Example:** a contractor who is cornered (a claim rejected in full, penalties applied, public criticism) has every reason to escalate; offering a face-saving settlement is Sun Tzu's "outlet".
- **Say it well:** "There's an old line from Sun Tzu: leave a surrounded army a way out. If we corner them, they'll fight; if we give them a dignified exit, we'll finish the project."`,
        },
        {
          kind: "explain",
          prompt: "Why does Sun Tzu's advice to leave a surrounded army a way out apply to a cornered contractor, and which of his ideas does not transfer to the ministry?",
          answer: "An opponent with no way out has nothing to lose by fighting, so it escalates; a face-saving exit makes settling its best response. The same logic holds for a contractor facing a full rejection, penalties and public criticism. His line that all warfare is based on deception transfers badly: with long-term partners in a repeated game, deception destroys the trust and reputation that future deals depend on.",
        },
        {
          kind: "flow",
          title: "Preparing a negotiation in 20 minutes",
          steps: [
            { label: "My BATNA", detail: "What I will do if this fails; its expected value" },
            { label: "Improve it", detail: "Get a second quote, a fallback, a deadline of my own" },
            { label: "Their BATNA", detail: "What they will do if this fails" },
            { label: "ZOPA", detail: "Both reservation prices; is there overlap?" },
            { label: "Interests", detail: "Why each side wants what it wants; tradeable issues" },
            { label: "Opening and target", detail: "An ambitious, defensible first offer; a fair split as the target" },
          ],
          caption: "Write each box down before you walk in. Most of the outcome is decided by this preparation.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Putting numbers on the table",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A contractor's claim: is there a deal, and where?",
          given: md`Illustrative, to show the reasoning only. A contractor claims KWD 2.0 m for extra work. If no agreement is reached, the claim goes to the contract's dispute process. Both sides' lawyers estimate: 40 % chance the full 2.0 m is awarded, 60 % chance 0.5 m is awarded. Each side would spend about 0.15 m on the process and wait about a year. Ignore the time value of money and treat both sides as risk neutral.`,
          steps: [
            { md: md`**Expected award:** $0.4 \times 2.0 + 0.6 \times 0.5 = 0.8 + 0.3 = 1.1$ m.` },
            { md: md`**Ministry's BATNA (cost):** expected award plus its own costs $= 1.1 + 0.15 = 1.25$ m. It should not pay more than 1.25 m to settle: that is its reservation price.` },
            { md: md`**Contractor's BATNA (receipt):** expected award minus its costs $= 1.1 - 0.15 = 0.95$ m. It should not accept less than 0.95 m.` },
            { md: md`**ZOPA:** 0.95 m to 1.25 m, a width of 0.30 m, which is exactly the two sides' combined process costs. Settling creates that value; fighting destroys it.` },
            { md: md`**Nash split:** $(0.95 + 1.25)/2 = 1.10$ m: each side is 0.15 m better off than its BATNA.` },
            { md: md`**Interests:** if the contractor's real problem is cash flow, paying an agreed amount within 30 days may let the ministry settle nearer the bottom of the zone, because speed is worth more to the contractor than to the ministry.` },
          ],
          result: md`A settlement between 0.95 m and 1.25 m beats the dispute for both sides, and the midpoint 1.10 m is the natural fair point. In a real public contract, any settlement goes through the ministry's legal, financial and audit approvals; the numbers tell you whether to seek one, not how to approve it.`,
        },
        {
          kind: "explain",
          prompt: "In the contractor-claim example, why is the ZOPA exactly as wide as the two sides' combined dispute costs, and what does that tell you about going to dispute?",
          answer: "Both sides expect the same award (1.1 m), so without process costs their reservation prices would meet at one point and settling would gain nothing. Each side's own costs (0.15 m) push the ministry's ceiling up and the contractor's floor down, opening a 0.30 m gap. That gap is value that settling saves and fighting destroys, so when both sides agree on the likely outcome, a dispute mostly hands money to the process.",
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: selling your car",
          given: md`You have a firm dealer offer of KWD 4,200 for your car. A buyer you met through a friend could buy a comparable car at a showroom for 5,000. Assume equal bargaining power.`,
          steps: [
            { md: md`Your reservation price is your BATNA (4,200); the buyer's is theirs (5,000). Compute the ZOPA width.` },
            { md: md`$5{,}000 - 4{,}200 =$ **800** KWD.`, hidden: true, check: { prompt: "Width of the ZOPA (KWD)", answer: 800, unit: "KWD", tolerance: { abs: 1 } } },
            { md: md`Find the Nash bargaining price.` },
            { md: md`$(4{,}200 + 5{,}000)/2 =$ **4,600** KWD: each side gains 400 over its BATNA.`, hidden: true, check: { prompt: "Nash bargaining price (KWD)", answer: 4600, unit: "KWD", tolerance: { abs: 1 } } },
          ],
          result: md`Open above 4,600 (an ambitious but defensible anchor, for example a recent listing for the same model), aim for about 4,600, and walk away below 4,200. And because the buyer came through a friend, this is a repeated game with your social circle: fairness has value beyond this one sale.`,
        },
      ],
    },
    {
      layer: "field",
      title: "At the table, at the ministry and at home",
      blocks: [
        {
          kind: "md",
          md: md`### Phrases that carry the ideas

| Idea | Instead of... | Say... |
|---|---|---|
| BATNA | "We'll walk away!" | "We do have other options, and I'd rather find something that works here." |
| Interests | "That's our final position." | "What's driving that number for you?" |
| Options for mutual gain | "Take it or leave it." | "What if we moved on the schedule and you moved on the price?" |
| Objective criteria | "That's too expensive." | "What's that based on? Can we look at the rates in the contract schedule?" |
| Fair split | "Meet me in the middle." | "We both gain from closing this; splitting the difference seems fair." |
| Golden bridge | "You were wrong." | "Given what we both know now, this seems a sensible way forward." |

### At the ministry

Negotiating in a public body has extra constraints: rules on variations, approvals from legal, finance and the Audit Bureau, and the need for a written, defensible basis. Your BATNA analysis becomes the justification memo: "a settlement of X is below our expected cost of dispute of Y". Use the contract's own rates and clauses as objective criteria.

### In social and family life

Most family negotiations are long repeated games with strong relationships. Interests matter more than positions, face matters a great deal, and a split that everyone sees as fair beats a clever win.`,
        },
        {
          kind: "xref",
          to: "fc04.batna-zopa",
          note: "Founder Core sales covers BATNA and ZOPA in pricing and enterprise deal negotiation.",
        },
        {
          kind: "xref",
          to: "m13.batna-zopa",
          note: "Track 0 module 13 applies BATNA and ZOPA to ministry communication and negotiation.",
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **No BATNA work.** Walking in without knowing your alternative means you accept bad deals or reject good ones on emotion.
- **An imaginary BATNA.** Overrating your alternative ("they'll never win in arbitration") makes you walk away from a good settlement. Use probabilities.
- **Revealing your reservation price.** Share interests freely; keep your walk-away number to yourself.
- **Splitting the difference too early.** The midpoint of two opening offers is not the midpoint of the ZOPA. Anchor carefully first.
- **Fake Sun Tzu.** Quote only what you can find in a full translation, and name it lightly: "an old line from Sun Tzu".`,
        },
        {
          kind: "checklist",
          title: "Negotiation preparation sheet",
          items: [
            "My BATNA, its expected value and how I could improve it before we meet.",
            "Their likely BATNA and what would make it worse or better.",
            "Both reservation prices and the ZOPA (or the reason there is none).",
            "Their interests and mine, and at least two issues we could trade.",
            "Objective criteria we can both accept (contract rates, market quotes, precedent).",
            "My opening offer, my target and my walk-away point, written down.",
            "A face-saving way for them to agree.",
          ],
        },
        { kind: "scenario", scenario: "pl06-s1" },
        {
          kind: "question",
          question: {
            id: "pl06-l04-p1",
            type: "short",
            prompt: md`You have been offered a new role (in another ministry department, a company or a venture) and you are about to discuss the package. Write your one-page preparation: (1) your BATNA and its value (if uncertain, an expected value with your estimated probabilities); (2) their likely BATNA; (3) your reservation point, target and opening; (4) at least three interests (yours and theirs) and two tradeable issues besides salary; (5) the two or three sentences you would actually say to open the conversation.`,
            rubric: [
              "States a concrete BATNA with a value, using an expected value where the alternative is uncertain.",
              "Estimates the other side's BATNA realistically (for example the next candidate, leaving the role vacant).",
              "Gives a reservation point set by the BATNA, a target and an ambitious but defensible opening, in that order.",
              "Lists real interests on both sides and at least two non-salary issues (title, scope, start date, training, flexibility, equity, review date).",
              "Opening sentences are warm, confident, interest-based and do not reveal the reservation point.",
              "Uses illustrative numbers clearly marked as such and does not invent real offers.",
            ],
            modelAnswer: md`**Illustrative numbers.**

**My BATNA:** stay in my current role at KWD 1,600 a month, with an estimated 50 % chance of a promotion to 1,850 within a year. Expected monthly value over the next year: about $0.5 \times 1{,}850 + 0.5 \times 1{,}600 = 1{,}725$.

**Their BATNA:** the second candidate on the shortlist, or leaving the role vacant for three to six months during a project with a deadline.

**Reservation point, target, opening:** walk away below 1,750 (my expected BATNA plus the cost of change); target 1,950; open at 2,050, anchored on the scope of the role (two plants instead of one).

**Interests:** mine: growth into programme management, a training budget for a project management certification, keeping my Thursday afternoon for my studies. Theirs: someone who can start before the next project phase, stability for at least two years, a person who can brief senior officials. **Tradeables:** start date (I can start three weeks earlier), a review at six months tied to agreed KPIs, the training budget, the title.

**What I would say:** "Thank you, I'm genuinely excited about this role, especially the chance to lead both plants. Before we talk numbers, I'd like to understand what success looks like in the first year, because I'd like the package to reflect that scope. I can also be flexible on the start date if timing matters for the next phase."`,
            explanation: md`Strong preparation puts numbers on the BATNA, separates reservation point from target and opening, and creates value with non-salary issues before splitting it.`,
            concepts: ["pl06.batna", "pl06.zopa", "pl06.interests-positions"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl06-r7", "pl06-r8", "pl06-r2"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl06-s1",
      title: "The variation claim",
      context: md`Illustrative. You lead the ministry side on a PV project. The EPC contractor has submitted a variation claim of KWD 1.6 m for extra civil work after unexpected ground conditions. Your engineer's estimate of a fair value is 0.9 to 1.1 m. The project is three months behind, and the contractor's project director asks for a meeting "to resolve this before it goes formal".`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The meeting is tomorrow. How do you prepare?`,
          choices: [
            { text: "Write down the ministry's BATNA (the formal dispute route: expected cost, time, effect on the schedule), estimate the contractor's, and list their likely interests.", next: "n2", score: 10, feedback: "Preparation is most of the outcome: you now know your walk-away point and where the zone might be." },
            { text: "Go in and listen first; numbers can come later.", next: "n2", score: 4, feedback: "Listening is good, but without a BATNA you cannot tell a good offer from a bad one in the room." },
            { text: "Decide in advance that you will not pay more than the engineer's lowest estimate, 0.9 m, whatever happens.", next: "n2", score: 3, feedback: "A rigid position without a BATNA analysis may be below the real ZOPA and push you into a costly dispute." },
          ],
        },
        n2: {
          md: md`The contractor opens: "1.6 m is our number. We can't move much." They also mention, almost in passing, that their cash flow is under strain because two interim payments are pending approval.`,
          choices: [
            { text: "Ask about the interim payments: what is pending, why, and how much speed would matter to them.", next: "n3", score: 10, feedback: "You heard an interest behind the position. Speed of payment may be worth much more to them than to the ministry." },
            { text: "Counter immediately at 0.6 m to anchor low.", next: "n3", score: 5, feedback: "Anchoring has a place, but an extreme counter without a basis invites a hardening of positions." },
            { text: "Say you will consider it and end the meeting.", next: "n3", score: 2, feedback: "You lose the chance to explore interests while they are on the table." },
          ],
        },
        n3: {
          md: md`It emerges that the two interim payments are delayed by missing documents on both sides. You estimate the ministry's expected cost of the formal route at about 1.25 m including time and process costs; the contractor's expected net receipt from that route is lower, around 0.95 m, because of their costs and cash pressure. What do you propose?`,
          choices: [
            { text: "Propose an objective basis (contract rates applied to measured quantities) and a package: settle near 1.0 to 1.1 m, with a joint task force to clear the interim payment documents within two weeks, and a recovery plan for the three months.", next: "n4", score: 10, feedback: "You work inside the ZOPA, use objective criteria, trade on their interest (cash flow) and grow the pie (schedule recovery)." },
            { text: "Offer to split the difference between 1.6 m and 0.9 m: 1.25 m.", next: "n4", score: 4, feedback: "Splitting the opening numbers lands at the top of your zone and ignores the value you could create on cash flow and schedule." },
            { text: "Threaten penalties for the delay unless they withdraw the claim.", next: "n4", score: 2, feedback: "A cornered contractor escalates. Leave an outlet: penalties are a tool, not an opening." },
          ],
        },
        n4: {
          md: md`The contractor's director says: "If I go back to my board with 1.05 m they will say I gave in." How do you respond?`,
          choices: [
            { text: "Give them a way to present it as a win: the measured basis, the faster interim payments and the schedule plan, all in a joint minute they can take to their board, subject to the ministry's approvals.", score: 10, feedback: "A golden bridge: the face-saving outlet that lets them say yes. The formal approval path stays intact." },
            { text: "Tell them that is their problem.", score: 1, feedback: "You may win the meeting and lose the project: in a repeated relationship, face matters." },
            { text: "Raise the number to 1.2 m to make it easier for them.", score: 4, feedback: "Still inside your zone, but you gave money where a framing and a document would have done the job." },
          ],
        },
      },
      concepts: ["pl06.batna", "pl06.zopa", "pl06.interests-positions", "pl06.sun-tzu"],
    },
  ],
  quiz: [
    {
      id: "pl06-l04-q1",
      type: "mcq",
      prompt: "What does BATNA stand for, and who introduced it?",
      options: [
        "Best Agreement To a Negotiated Alternative; Thomas Schelling",
        "Best Alternative To a Negotiated Agreement; Roger Fisher and William Ury",
        "Bargaining And Trading Negotiation Analysis; Howard Raiffa",
        "Best Available Terms for a New Agreement; John Nash",
      ],
      answer: 1,
      explanation: md`*Getting to Yes* (1981), from the Harvard Negotiation Project.`,
      concepts: ["pl06.batna"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl06-l04-q2",
      type: "numeric",
      prompt: md`Your alternative is uncertain: 60 % chance of a KWD 10,000 contract elsewhere and 40 % chance of nothing. What is the expected value of your BATNA (KWD)?`,
      answer: 6000,
      tolerance: { abs: 1 },
      unit: "KWD",
      explanation: md`$0.6 \times 10{,}000 + 0.4 \times 0 = 6{,}000$ KWD. A risk-averse person would treat it as worth somewhat less.`,
      concepts: ["pl06.batna"],
      difficulty: 1,
    },
    {
      id: "pl06-l04-q3",
      type: "numeric",
      prompt: md`A seller's reservation price is KWD 30,000 and a buyer's is KWD 36,000. With equal bargaining power, what price does the Nash bargaining solution predict (KWD)?`,
      answer: 33000,
      tolerance: { abs: 1 },
      unit: "KWD",
      explanation: md`ZOPA 30,000 to 36,000; the midpoint is $(30{,}000 + 36{,}000)/2 = 33{,}000$, so each side gains 3,000 over its BATNA.`,
      concepts: ["pl06.nash-bargaining", "pl06.zopa"],
      difficulty: 1,
    },
    {
      id: "pl06-l04-q4",
      type: "multi",
      prompt: "Which are among Fisher and Ury's four principles? (Select all that apply.)",
      options: [
        "Separate the people from the problem",
        "Focus on interests, not positions",
        "Invent options for mutual gain",
        "Insist on objective criteria",
        "Always make the first offer",
      ],
      answer: [0, 1, 2, 3],
      explanation: md`The four principles of principled negotiation. First offers are a separate question (anchoring), not one of the four.`,
      concepts: ["pl06.interests-positions"],
      difficulty: 1,
    },
    {
      id: "pl06-l04-q5",
      type: "decision",
      prompt: md`At a diwaniya, someone quotes a line "from Sun Tzu" that you are fairly sure is not in the text, to support taking over a struggling family business. You want to add something useful without embarrassing him. Best move?`,
      options: [
        { text: "Correct him publicly: that quote is fake.", score: 0.2, feedback: "Even if you are right, humiliating someone in a majlis costs more than it gains, and you could be wrong." },
        { text: "Build on the idea with a line you know is in the text: \"Sun Tzu also says to know the enemy and know yourself, so the first step is to know the business's numbers.\"", score: 1, feedback: "You add an accurate line, move the conversation to substance and keep everyone's face." },
        { text: "Say nothing.", score: 0.5, feedback: "Harmless, but a chance to steer to the real question (the numbers) is missed." },
      ],
      explanation: md`Many popular Sun Tzu quotes cannot be found in standard translations; using a line you know is there, kindly, is the polymath's move.`,
      concepts: ["pl06.sun-tzu"],
      difficulty: 2,
    },
    {
      id: "pl06-l04-q6",
      type: "order",
      prompt: "Order the preparation steps for a negotiation.",
      items: [
        "Work out your BATNA and its value",
        "Try to improve your BATNA",
        "Estimate their BATNA",
        "Find the ZOPA from both reservation prices",
        "Map interests and tradeable issues",
        "Set opening offer, target and walk-away point",
      ],
      explanation: md`Alternatives first (yours, then theirs), then the zone, then the interests that create value, then the numbers you will use in the room.`,
      concepts: ["pl06.batna", "pl06.zopa"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl06-l04-f1", front: "BATNA", back: "Best Alternative To a Negotiated Agreement: what you do if this fails. Fisher and Ury, *Getting to Yes*, 1981.", concepts: ["pl06.batna"] },
    { id: "pl06-l04-f2", front: "Expected BATNA", back: md`$E = \sum_i p_i v_i - c$: probability-weighted value of the alternative minus the cost of pursuing it.`, concepts: ["pl06.batna"] },
    { id: "pl06-l04-f3", front: "Reservation price", back: "The worst deal you would still accept; set by your BATNA. Keep it private.", concepts: ["pl06.zopa"] },
    { id: "pl06-l04-f4", front: "ZOPA", back: "Zone of possible agreement: the overlap between both sides' reservation prices. No overlap, no rational deal (on that issue alone).", concepts: ["pl06.zopa"] },
    { id: "pl06-l04-f5", front: "Interests vs positions", back: "Position: what they demand. Interest: why. The orange story: one wanted the juice, the other the peel.", concepts: ["pl06.interests-positions"] },
    { id: "pl06-l04-f6", front: "Fisher and Ury: what to insist on when a price is disputed", back: "Objective criteria: contract rates, market quotes, precedent.", concepts: ["pl06.interests-positions"] },
    { id: "pl06-l04-f7", front: "Nash bargaining solution", back: md`Each gets its BATNA plus half the surplus; for price: $P^{*} = (r_s + r_b)/2$. Nash, *Econometrica*, 1950.`, concepts: ["pl06.nash-bargaining"] },
    { id: "pl06-l04-f8", front: "Rubinstein (1982)", back: "In alternating-offer bargaining, the more patient side gets the bigger share. Deadlines and cash pressure weaken you.", concepts: ["pl06.nash-bargaining"] },
    { id: "pl06-l04-f9", front: "Sun Tzu: win without fighting", back: "\"Supreme excellence consists in breaking the enemy's resistance without fighting.\" (Giles, chapter III)", concepts: ["pl06.sun-tzu"] },
    { id: "pl06-l04-f10", front: "Sun Tzu: the outlet", back: "\"When you surround an army, leave an outlet free. Do not press a desperate foe too hard.\" (Giles, chapter VII): the face-saving exit.", concepts: ["pl06.sun-tzu"] },
    { id: "pl06-l04-f11", front: "The Art of War: origin", back: "Attributed to Sun Tzu (Sun Wu), traditionally late 6th century BCE; scholars date the text to the Warring States period. Giles translation, 1910.", concepts: ["pl06.sun-tzu"] },
    { id: "pl06-l04-f12", front: "Why does a better BATNA give you more negotiating power?", back: "You can credibly walk away, so the other side must offer more than your alternative to close the deal.", concepts: ["pl06.batna"] },
    { id: "pl06-l04-f13", front: "How did China's Warring States period, the setting of The Art of War, end?", back: "In 221 BCE, when the state of Qin conquered its rivals and unified China.", concepts: ["pl06.sun-tzu"] },
    { id: "pl06-l04-f14", front: "At the ministry, what does your BATNA analysis become on paper?", back: "The justification memo: a settlement of X is below our expected cost of dispute of Y, using contract rates as objective criteria.", concepts: ["pl06.batna"] },
  ],
};

export default lesson;
