import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl06-l02",
  title: "Cooperation over time: repeated games, tit-for-tat and the stag hunt",
  summary:
    "Why cooperation survives when people expect to meet again: the shadow of the future and the threshold it must pass, Axelrod's tournaments and what tit-for-tat really teaches (nice, retaliatory, forgiving, clear), the problem of noise, and the stag hunt, where the obstacle is not temptation but trust.",
  minutes: 50,
  takeaway: "People cooperate when they expect to meet again: lengthen the shadow of the future, start in good faith, respond in kind, and forgive quickly because mistakes happen.",
  apply: "This week, choose one working relationship (a contractor, a colleague in another department) and make the future visible: agree a regular check-in or a review tied to the next renewal. The next time something goes wrong, ask before you assume bad intent. Note what happened.",
  objectives: [
    "You can explain why repetition can turn a prisoner's dilemma into cooperation, and compute the continuation probability it needs.",
    "You can state what Axelrod's tournaments found, and what they did not prove.",
    "You can tell a stag hunt (a trust problem) from a prisoner's dilemma (a temptation problem) and compute the belief needed to cooperate.",
    "You can design a working relationship that rewards cooperation and survives honest mistakes.",
  ],
  concepts: [
    { id: "pl06.repeated-games", name: "Repeated games and the shadow of the future", description: "When the same players expect to meet again, today's defection costs tomorrow's cooperation. Cooperation is stable if the chance of continuing is high enough: delta at least (T minus R) over (T minus P).", competency: "pl-strategy", related: ["pl06.prisoners-dilemma", "pl06.tit-for-tat"] },
    { id: "pl06.tit-for-tat", name: "Tit-for-tat", description: "Cooperate first, then copy the other player's last move. Won both of Axelrod's tournaments (1980) by being nice, retaliatory, forgiving and clear; vulnerable to noise.", competency: "pl-strategy", related: ["pl06.repeated-games"] },
    { id: "pl06.stag-hunt", name: "Stag hunt", description: "A coordination game with two equilibria: everyone cooperates for a big shared prize, or everyone takes a small safe prize. Cooperation needs enough confidence that others will cooperate.", competency: "pl-strategy", related: ["pl06.nash-equilibrium", "pl06.focal-point"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why the future makes us cooperate",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will work with the same contractors, departments and families for decades. Kuwait is a small country where reputations travel fast, which makes almost every relationship a repeated game. Knowing why repetition sustains cooperation, and how a single misunderstanding can unravel it, helps you build relationships at the ministry and in business that survive pressure.`,
        },
        {
          kind: "timeline",
          title: "Ideas about cooperation, from Rousseau to computer tournaments",
          events: [
            { year: 1755, label: "Rousseau's stag hunt", detail: "In his *Discourse on Inequality*, Rousseau describes hunters who must all hold their posts to catch a deer." },
            { year: 1914, label: "Trench truces in the First World War", detail: "On quiet stretches of the Western Front, facing units develop a tacit live-and-let-live restraint." },
            { year: 1950, label: "The prisoner's dilemma at RAND", detail: "The game that shows why cooperation is hard is born (lesson 1)." },
            { year: 1980, label: "Axelrod's two tournaments", detail: "Computer strategies play a repeated prisoner's dilemma; tit-for-tat wins both." },
            { year: 1984, label: "The Evolution of Cooperation", detail: "Axelrod's book takes the results to a wide audience." },
            { year: 1992, label: "Generosity beats noise", detail: "Nowak and Sigmund (1992, 1993) show that forgiving strategies do better when mistakes happen." },
            { year: 2004, label: "Skyrms's The Stag Hunt", detail: "The philosopher Brian Skyrms makes the stag hunt a central model of social cooperation." },
          ],
          caption: "Two centuries separate Rousseau's story from Axelrod's tournaments, but both ask the same question: when do people trust each other enough to cooperate?",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Robert Axelrod and Anatol Rapoport?",
          md: md`**Robert Axelrod** (born 1943) is an American political scientist at the University of Michigan. He ran his tournaments in 1980, a tense moment in the Cold War (lesson 1): the Soviet Union had just invaded Afghanistan, in December 1979, and the nuclear arms race seemed endless. His question was urgent: can cooperation emerge between rivals when there is no central authority to enforce it? Computers were new in universities, so he asked experts to send strategies as programs and let them play each other. The winning entry came from **Anatol Rapoport** (1911 to 2007), a mathematician and psychologist born in the Russian Empire who moved to the United States as a boy and later to the University of Toronto. Rapoport had studied the prisoner's dilemma for years and was a lifelong critic of the arms race. Axelrod's 1981 coauthor, **W. D. Hamilton**, was a leading British evolutionary biologist, which is why the work spread into biology.`,
        },
        {
          kind: "md",
          md: md`### 1. Repeated games and the shadow of the future

**Statement to memorise:** when players expect to meet again, defecting today costs cooperation tomorrow; cooperation holds if the **shadow of the future** is long enough.

- **Origin:** the idea that repetition can support cooperation circulated among game theorists in the 1950s and is called the **folk theorem** because nobody could claim it; it was formalised by several authors in the 1950s to 1980s. Robert Axelrod popularised the phrase "the shadow of the future" in *The Evolution of Cooperation* (1984).
- **Why it holds:** if you defect now you gain $T - R$ once, but the other player punishes you, so every later round pays $P$ instead of $R$. If the chance $\delta$ that the relationship continues is high enough, the stream of lost rewards outweighs the one-time gain. With the **grim trigger** rule (cooperate until the other defects, then defect for ever), cooperation is stable when the condition below holds.
- **Evidence strength:** solid in theory and supported in experiments: cooperation in laboratory prisoner's dilemmas is higher when the game has an uncertain end and a high continuation probability than when it is one-shot or has a known last round.
- **Limits:** a known last round unravels it (by backward induction both defect in the last round, then the one before, and so on). The folk theorem also says *many* outcomes can be sustained, including bad ones, so repetition makes cooperation possible, not certain.
- **Example:** a contractor who expects more ministry projects behaves differently from one finishing its last job in Kuwait. A merchant in a souq where everyone knows everyone keeps quality up.
- **Say it well:** "They'll play fair as long as they expect to work with us again, so let's make sure the next project depends on how this one goes."`,
        },
        { kind: "equation", formula: "pl06-coop-threshold" },
        {
          kind: "callout",
          tone: "context",
          title: "What was the First World War, and what were the trench truces?",
          md: md`The **First World War** (1914 to 1918) set Britain, France, Russia and their allies against Germany, Austria-Hungary and the **Ottoman Empire**, which then ruled much of the Arab world. On the **Western Front**, in Belgium and northern France, the armies dug lines of trenches facing each other across a strip of "no man's land", often a few hundred metres wide, and stayed in roughly the same places for years. Around nine to ten million soldiers died in the war. In quiet sectors the same units faced each other week after week: a repeated game. The historian **Tony Ashworth** documented (1980) how many settled into an unspoken **live and let live** system, for example not shelling at mealtimes and answering any attack in kind, while commanders tried to break it with raids and rotations. Axelrod used Ashworth's work as his main real-world case.`,
        },
        {
          kind: "md",
          md: md`With the standard payoffs $T = 5$, $R = 3$, $P = 1$: $\delta \geq (5 - 3)/(5 - 1) = 0.5$. The relationship needs at least an even chance of another round. The expected number of rounds is $1/(1 - \delta)$, so $\delta = 0.5$ means about two rounds in expectation.

### 2. Tit-for-tat and Axelrod's tournaments

**Statement to memorise:** **tit-for-tat**: cooperate first, then copy whatever the other player did last time; it wins by being **nice, retaliatory, forgiving and clear**.

- **Origin:** in 1980 the political scientist Robert Axelrod (University of Michigan) invited game theorists to submit computer strategies for a repeated prisoner's dilemma round robin. The first tournament had 14 entries plus a random strategy, with matches of 200 rounds; the simplest entry, tit-for-tat, submitted by Anatol Rapoport, scored highest. In a second tournament with 62 entries and matches of uncertain length, tit-for-tat won again. Results: two 1980 papers in the *Journal of Conflict Resolution*, Axelrod and Hamilton in *Science* (1981), and the book (1984).
- **Why it holds:** it is **nice** (never defects first, so it gets long runs of $R$ with other nice strategies), **retaliatory** (exploiters are punished at once), **forgiving** (it returns to cooperation as soon as the other does) and **clear** (others quickly learn that cooperation pays with it).
- **Evidence strength:** solid for what it is, a simulation among the strategies that were submitted; contested as a universal rule. Tit-for-tat never beats its opponent in a single match (it can only tie or lose by one exploitation); it wins on total score by doing well with many partners. Later work showed that no single strategy is best against every population (Boyd and Lorberbaum, 1987).
- **Limits:** **noise**. If one cooperative move is misread as a defection, two tit-for-tat players fall into an echo of alternating retaliation. Strategies that forgive some defections (**generous tit-for-tat**) or repeat a move after a good result and switch after a bad one (**win-stay, lose-shift**) do better when mistakes happen (Nowak and Sigmund, *Nature*, 1992 and 1993).
- **Example:** trench warfare in the First World War, which Axelrod analysed: opposing units on quiet sectors often developed "live and let live" restraint, answering shelling with shelling and quiet with quiet.
- **Say it well:** "My rule with partners is simple: I start in good faith, I respond in kind, and I don't hold grudges once things are back on track."`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Cumulative score over 10 rounds (T = 5, R = 3, P = 1, S = 0)",
          xKey: "round",
          xLabel: "Round",
          yLabel: "Cumulative payoff",
          series: [
            { key: "tftPair", label: "Tit-for-tat playing tit-for-tat (each)" },
            { key: "alldVsTft", label: "Always-defect playing tit-for-tat (defector)" },
            { key: "tftVsAlld", label: "Tit-for-tat playing always-defect" },
            { key: "alldPair", label: "Always-defect playing always-defect (each)" },
          ],
          data: [
            { round: 1, tftPair: 3, alldVsTft: 5, tftVsAlld: 0, alldPair: 1 },
            { round: 2, tftPair: 6, alldVsTft: 6, tftVsAlld: 1, alldPair: 2 },
            { round: 3, tftPair: 9, alldVsTft: 7, tftVsAlld: 2, alldPair: 3 },
            { round: 4, tftPair: 12, alldVsTft: 8, tftVsAlld: 3, alldPair: 4 },
            { round: 5, tftPair: 15, alldVsTft: 9, tftVsAlld: 4, alldPair: 5 },
            { round: 6, tftPair: 18, alldVsTft: 10, tftVsAlld: 5, alldPair: 6 },
            { round: 7, tftPair: 21, alldVsTft: 11, tftVsAlld: 6, alldPair: 7 },
            { round: 8, tftPair: 24, alldVsTft: 12, tftVsAlld: 7, alldPair: 8 },
            { round: 9, tftPair: 27, alldVsTft: 13, tftVsAlld: 8, alldPair: 9 },
            { round: 10, tftPair: 30, alldVsTft: 14, tftVsAlld: 9, alldPair: 10 },
          ],
          caption: "The defector beats tit-for-tat head to head (14 against 9 after 10 rounds), but a pair of tit-for-tat players earns 30 each. Tit-for-tat wins tournaments by finding partners, not by beating them.",
        },
        {
          kind: "explain",
          prompt: "Tit-for-tat never beats its opponent in a single match. How, then, did it win Axelrod's tournaments?",
          answer: "Scores were totals across all matches, not wins. Against other nice strategies tit-for-tat earned long runs of mutual cooperation, and against exploiters it lost only the first round before retaliating, so it was never badly hurt. Aggressive strategies beat it by a few points head to head but dragged each other down to mutual defection. Doing well with many partners beats winning individual fights.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Jean-Jacques Rousseau?",
          md: md`**Jean-Jacques Rousseau** (1712 to 1778) was a philosopher born in Geneva who lived mostly in France during the **Enlightenment**, the eighteenth-century European movement that questioned kings, churches and tradition in the name of reason. He wrote his *Discourse on Inequality* (1755) for an essay competition of the Academy of Dijon, which asked how inequality among people began. His answer was a story of early humans slowly forming societies, and the stag hunt appears in it as a picture of how fragile cooperation is when a small, sure prize is within reach. His later book *The Social Contract* (1762) inspired many leaders of the **French Revolution** of 1789, which overthrew the French monarchy. For game theory, one short passage became the classic model of trust.`,
        },
        {
          kind: "md",
          md: md`### 3. The stag hunt

**Statement to memorise:** in a **stag hunt** everyone gains most if all cooperate, but cooperating is risky if you doubt the others, so a safe, worse outcome is also stable.

- **Origin:** Jean-Jacques Rousseau, *Discourse on the Origin and Foundations of Inequality among Men* (1755): hunters must all hold their posts to catch a deer, but if a hare passes near one of them he chases it and the deer escapes. The philosopher Brian Skyrms made it a central model of social cooperation in *The Stag Hunt and the Evolution of Social Structure* (2004).
- **Why it holds:** unlike the prisoner's dilemma, nobody is tempted to defect on a cooperator: if others hunt the stag, you want to hunt it too. There are two equilibria, (stag, stag) and (hare, hare). Which one happens depends on **beliefs**: you hunt the stag only if you are confident enough that others will. Harsanyi and Selten (1988) called the safer equilibrium **risk dominant** when the confidence needed exceeds one half.
- **Evidence strength:** solid. In coordination experiments groups often settle on the safe, inefficient outcome, especially when they are large or cannot communicate (for example Van Huyck, Battalio and Beil, *American Economic Review*, 1990); communication and small groups help.
- **Limits:** it assumes the payoffs are known and that the safe option is really safe. If some players can gain by deviating from (stag, stag), you are back in a prisoner's dilemma.
- **Example:** a joint project between the ministry, a research institute and a utility: each partner would gladly commit staff if the others do, but nobody wants to be the only one who committed. Startups face the same thing when early customers wait for other customers.
- **Say it well:** "Everyone here wants the big outcome; the problem isn't greed, it's that nobody wants to commit first. Let's all commit at the same time, in writing."`,
        },
        { kind: "equation", formula: "pl06-stag-threshold" },
        {
          kind: "matrix",
          title: "The stag hunt (your payoff, their payoff)",
          xAxis: ["They hunt stag", "They hunt hare"],
          yAxis: ["You hunt hare", "You hunt stag"],
          cells: [
            { label: "(4, 4): the stag", detail: "Both cooperate. Best for both, and an equilibrium." },
            { label: "(0, 3): left alone", detail: "You held your post; they went for the hare." },
            { label: "(3, 0)", detail: "You took the safe hare; they waited in vain." },
            { label: "(3, 3): two hares", detail: "Safe and worse. Also an equilibrium." },
          ],
          caption: "Stag pays 4 if the other hunts stag and 0 if not; hare pays 3 whatever happens. You need to believe p is at least 0.75 that the other will hunt stag.",
        },
        {
          kind: "explain",
          prompt: "Why does a stag hunt need reassurance and simultaneous commitment rather than penalties, unlike a prisoner's dilemma?",
          answer: "In a stag hunt nobody is tempted to defect on a cooperator: if the others hunt the stag, you want to hunt it too. The only reason to take the hare is fear that the others will not show up. Penalties address temptation, which is absent here, and can insult partners. What removes the fear is confidence that everyone is committing, which a joint signing or a public announcement provides.",
        },
      ],
    },
    {
      layer: "applied",
      title: "How long a shadow, how much trust",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Will a maintenance contractor keep its promises?",
          given: md`Illustrative. A ministry signs one-year O&M contracts that can be renewed. Each year the contractor can **perform** (full staffing; profit KWD 3 hundred thousand for it) or **cut corners** (profit 5 hundred thousand that year, until detected). If corners are cut, the ministry switches to strict supervision and penalties for all later years, leaving the contractor 1 hundred thousand a year. The contractor believes the chance of renewal each year is $\delta$.`,
          steps: [
            { md: md`**Map to the payoffs:** $T = 5$ (cut corners while the ministry trusts), $R = 3$ (perform under trust), $P = 1$ (strict regime).` },
            { md: md`**Threshold:** $\delta^{*} = (T - R)/(T - P) = (5 - 3)/(5 - 1) = 0.5$.` },
            { md: md`**Interpret:** if the contractor believes renewal is more likely than not, performing is in its own interest. If the ministry signals that renewal is a formality (or that the market is closing), $\delta$ falls and corner cutting becomes rational.` },
            { md: md`**Check with values:** at $\delta = 0.8$, performing is worth $3/(1 - 0.8) = 15$; cutting is worth $5 + 0.8 \times 1/(1 - 0.8) = 5 + 4 = 9$. Performing wins. At $\delta = 0.3$: performing $3/0.7 \approx 4.29$; cutting $5 + 0.3 \times 1/0.7 \approx 5.43$. Cutting wins.` },
          ],
          result: md`The lever is not trust but the shadow of the future: make renewal real, conditional on performance and visible (KPIs reviewed each year). A long contract with no review can weaken incentives near the end; a short contract with credible, performance-based renewal strengthens them.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: thresholds for cooperation and for trust",
          given: md`Part A: a repeated dilemma with $T = 9$, $R = 6$, $P = 1$. Part B: a stag hunt where stag pays 5 if the other also hunts stag and 0 if not, while hare always pays 2.`,
          steps: [
            { md: md`Part A: $\delta^{*} = (T - R)/(T - P) = (9 - 6)/(9 - 1)$.` },
            { md: md`$\delta^{*} = 3/8 = 0.375$: cooperation survives if the chance of another round is at least 37.5 %.`, hidden: true, check: { prompt: "Minimum continuation probability for cooperation (as a decimal)", answer: 0.375, tolerance: { abs: 0.005 } } },
            { md: md`Part B: hunt stag if $5p \geq 2$.` },
            { md: md`$p^{*} = 2/5 = 0.4$. Below one half, so here the stag equilibrium is also risk dominant: trust is easier to build.`, hidden: true, check: { prompt: "Minimum belief that the other hunts stag (as a decimal)", answer: 0.4, tolerance: { abs: 0.005 } } },
          ],
          result: md`A bigger reward for cooperating (or a smaller temptation) lowers the threshold. That is the practical message: when cooperation is fragile, raise $R$ or the stag payoff, or lower $T$ and the safe payoff, rather than giving speeches about trust.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Building relationships that survive mistakes",
      blocks: [
        {
          kind: "md",
          md: md`### Translating the theory into habits

| Principle | At the ministry | In a venture | In family and social life |
|---|---|---|---|
| Lengthen the shadow | Tie renewals and future invitations to performance | Prefer customers and partners you will see again | Relationships in Kuwait are long; act like it |
| Be nice first | Open with good faith and clear expectations | Give a small favour before asking for one | Greet first, offer first |
| Retaliate proportionately | Apply the contract's remedy, not a vendetta | Respond to a missed payment with the agreed step | One reply, not a feud |
| Forgive quickly | Once performance is back, say so and move on | Do not punish a partner for a fixed mistake | Accept an apology the same day |
| Be clear | Written KPIs and consequences | Simple, predictable terms | Say what you expect, kindly |
| Allow for noise | Ask before you assume bad intent | Check facts before you retaliate | A missed call is not an insult |

**Stag hunts need simultaneous commitment.** When partners all want the big outcome but nobody moves first, use a joint signing, a memorandum all parties sign on the same day, or a launch where everyone's contribution is announced together.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **The echo.** A delayed email is read as a snub, you reply coldly, they reply coldly, and a good relationship spirals. Tit-for-tat without generosity amplifies noise. Ask first.
- **Known last rounds.** A contractor in its final year, a colleague about to transfer: cooperation weakens when the end is visible. Add a reason for the future (references, final retention payment, a handover review).
- **Treating a stag hunt as a prisoner's dilemma.** Threats and penalties insult partners who only needed reassurance. If the problem is trust, give a signal and a joint commitment, not a punishment clause.
- **"Tit-for-tat is always best."** It is not: it was best against one pool of strategies. In noisy settings, be more forgiving.`,
        },
        {
          kind: "checklist",
          title: "Designing a cooperative relationship",
          items: [
            "Both sides expect future dealings, and they know those dealings depend on behaviour now.",
            "Expectations and consequences are written and simple.",
            "The first response to a problem is a question, not a retaliation.",
            "Retaliation, when needed, is proportionate and ends as soon as behaviour returns.",
            "End-of-relationship incentives exist (retention, references, handover review).",
            "Where the issue is trust rather than temptation, all parties commit at the same time.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl06-l02-p1",
            type: "short",
            prompt: md`A relationship at work has gone cold after a misunderstanding: a counterpart (a contractor's project manager or a colleague in another department) believes you went over their head to the director, which you did not intend. Cooperation on your shared project has stopped. Write: (1) which game this is and why; (2) the message you would send or say to restart cooperation (3 to 5 sentences); (3) the rule you will follow from now on to avoid the echo; (4) one change that lengthens the shadow of the future for both of you.`,
            rubric: [
              "Recognises a repeated game with noise (a misread move) and names the echo effect of strict tit-for-tat.",
              "The message takes the first cooperative step without grovelling: acknowledges how it looked, states the intent plainly, proposes a concrete next step.",
              "Avoids blame and does not retaliate for the cold response.",
              "States a forgiving, clear rule (for example ask before assuming bad intent; respond in kind but return to cooperation at once).",
              "Proposes a concrete link between present behaviour and future dealings (joint review, shared milestone, regular check-in).",
            ],
            modelAnswer: md`**The game:** a repeated prisoner's dilemma with noise. My message to the director was read as a defection, they retaliated by going quiet, and if I answer coldly we fall into the echo that two strict tit-for-tat players produce.

**What I would say:** "Abu Khalid, I think my email to the director came across as going over your head, and I can see why it looked that way. That was not my intention: I was answering a question he had asked me directly. I value how we work together on this project. Could we sit down for twenty minutes on Sunday to agree the next two milestones, and from now on I will copy you first on anything that touches your scope."

**My rule:** start in good faith, respond in kind, but ask before assuming bad intent and return to cooperation the moment the other side does.

**Lengthening the shadow:** a fortnightly joint check-in on the project, with a short shared update to the director from both of us, so each of us benefits from the other looking good.`,
            explanation: md`The strongest answers take the first cooperative step themselves, remove the noise by stating intent, and change the structure so the future rewards cooperation.`,
            concepts: ["pl06.tit-for-tat", "pl06.repeated-games"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl06-r3", "pl06-r4", "pl06-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl06-l02-q1",
      type: "numeric",
      prompt: md`In a repeated prisoner's dilemma with $T = 6$, $R = 4$, $P = 2$, what is the minimum continuation probability $\delta$ for grim-trigger cooperation to be stable? (decimal)`,
      answer: 0.5,
      tolerance: { abs: 0.005 },
      explanation: md`$\delta^{*} = (T - R)/(T - P) = (6 - 4)/(6 - 2) = 2/4 = 0.5$.`,
      concepts: ["pl06.repeated-games"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl06-l02-q2",
      type: "multi",
      prompt: "Which properties did Axelrod identify as reasons for tit-for-tat's success? (Select all that apply.)",
      options: ["Nice (never defects first)", "Retaliatory", "Forgiving", "Clear", "It beats every opponent head to head"],
      answer: [0, 1, 2, 3],
      explanation: md`Tit-for-tat never wins a single match outright: at best it ties. It wins on total score by cooperating with nice strategies and limiting exploitation.`,
      concepts: ["pl06.tit-for-tat"],
      difficulty: 1,
    },
    {
      id: "pl06-l02-q3",
      type: "mcq",
      prompt: "Two tit-for-tat players fall into alternating retaliation after one move is misread. What is the standard fix?",
      options: [
        "Switch to always defect",
        "Forgive some defections (generous tit-for-tat) or use win-stay, lose-shift",
        "End the relationship",
        "Retaliate twice as hard to deter future mistakes",
      ],
      answer: 1,
      explanation: md`Nowak and Sigmund (1992, 1993) showed that some forgiveness, or win-stay lose-shift, restores cooperation when errors occur.`,
      concepts: ["pl06.tit-for-tat"],
      difficulty: 1,
    },
    {
      id: "pl06-l02-q4",
      type: "decision",
      prompt: md`Three agencies all want a joint solar monitoring platform. Each would contribute staff and data if the others do, but none wants to be the only one that commits. A colleague proposes heavy penalty clauses for any agency that withdraws. Your view?`,
      options: [
        { text: "Support the penalties: without punishment they will defect.", score: 0.3, feedback: "Nobody here is tempted to defect on cooperators; this is a stag hunt, a trust problem. Penalties can insult partners and slow the signing." },
        { text: "Propose that all three sign one memorandum on the same day, with each contribution named and announced together.", score: 1, feedback: "Simultaneous, public commitment removes the fear of being first, which is what a stag hunt needs." },
        { text: "Wait for one agency to commit first.", score: 0.1, feedback: "That is exactly the waiting game that keeps everyone at the safe, worse equilibrium." },
      ],
      explanation: md`Diagnose the game first: temptation problems need enforcement; trust problems need signals and simultaneous commitment.`,
      concepts: ["pl06.stag-hunt"],
      difficulty: 2,
    },
    {
      id: "pl06-l02-q5",
      type: "numeric",
      prompt: md`In a stag hunt, stag pays 8 if the other also hunts stag and 0 otherwise; hare pays 6 whatever happens. What minimum probability that the other hunts stag makes stag worth it? (decimal)`,
      answer: 0.75,
      tolerance: { abs: 0.005 },
      explanation: md`$8p \geq 6 \Rightarrow p \geq 0.75$. Above one half, so (hare, hare) is risk dominant: expect cautious players to settle there without reassurance.`,
      concepts: ["pl06.stag-hunt"],
      difficulty: 2,
    },
    {
      id: "pl06-l02-q6",
      type: "mcq",
      prompt: "Why does cooperation in a repeated prisoner's dilemma unravel when the last round is known in advance?",
      options: [
        "Players get bored",
        "In the last round there is no future to protect, so both defect; then the second-to-last round has no future either, and so on backwards",
        "The payoffs change in the last round",
        "Tit-for-tat stops working after 200 rounds",
      ],
      answer: 1,
      explanation: md`Backward induction. Uncertain endings (or a high continuation probability) keep the shadow of the future alive.`,
      concepts: ["pl06.repeated-games"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl06-l02-f1", front: "Shadow of the future", back: "The weight of future rounds. Cooperation holds when the chance of meeting again is high enough.", concepts: ["pl06.repeated-games"] },
    { id: "pl06-l02-f2", front: "Cooperation threshold (grim trigger)", back: md`$\delta \geq \dfrac{T - R}{T - P}$; with 5, 3, 1 it is 0.5.`, concepts: ["pl06.repeated-games"] },
    { id: "pl06-l02-f3", front: "Expected number of rounds", back: md`$1/(1 - \delta)$: at $\delta = 0.8$, five rounds.`, concepts: ["pl06.repeated-games"] },
    { id: "pl06-l02-f4", front: "Folk theorem", back: "With enough patience, repetition can sustain cooperation (and many other outcomes). Named because it circulated without a single author.", concepts: ["pl06.repeated-games"] },
    { id: "pl06-l02-f5", front: "Tit-for-tat", back: "Cooperate first, then copy the other's last move. Submitted by Anatol Rapoport; won both Axelrod tournaments (1980).", concepts: ["pl06.tit-for-tat"] },
    { id: "pl06-l02-f6", front: "Tit-for-tat: why does being 'nice' help it win?", back: "It never defects first, so it earns long runs of mutual cooperation with other nice strategies.", concepts: ["pl06.tit-for-tat"] },
    { id: "pl06-l02-f7", front: "Tit-for-tat's weakness", back: "Noise: one misread move starts an echo of retaliation. Fix: generosity or win-stay, lose-shift (Nowak and Sigmund).", concepts: ["pl06.tit-for-tat"] },
    { id: "pl06-l02-f8", front: "Stag hunt: what is the obstacle to cooperation?", back: "Trust, not temptation. There are two equilibria: all cooperate for the big prize, or all take the safe small one.", concepts: ["pl06.stag-hunt"] },
    { id: "pl06-l02-f9", front: "Stag hunt threshold", back: md`Hunt stag if $p \geq c/a$ (safe payoff over stag payoff, when a lone stag hunter gets 0). 3/4 = 0.75 in the classic numbers.`, concepts: ["pl06.stag-hunt"] },
    { id: "pl06-l02-f10", front: "Prisoner's dilemma vs stag hunt: the fix", back: "Dilemma (temptation): change payoffs, enforce, repeat. Stag hunt (trust): signal and commit simultaneously.", concepts: ["pl06.stag-hunt", "pl06.prisoners-dilemma"] },
    { id: "pl06-l02-f11", front: "Why does a known last round unravel cooperation in a repeated prisoner's dilemma?", back: "Backward induction: in the last round there is no future to protect, so both defect; then the round before has no future either, and so on.", concepts: ["pl06.repeated-games"] },
    { id: "pl06-l02-f12", front: "Tit-for-tat: why does being 'forgiving' matter?", back: "It returns to cooperation as soon as the other side does, so one punishment does not become a feud.", concepts: ["pl06.tit-for-tat"] },
    { id: "pl06-l02-f13", front: "Who first told the stag hunt story, and in which book?", back: "Jean-Jacques Rousseau, *Discourse on Inequality* (1755).", concepts: ["pl06.stag-hunt"] },
    { id: "pl06-l02-f14", front: "Why might a ministry contractor cut corners in its final contract year?", back: "The shadow of the future disappears: there is no renewal to protect. Retention payments, references or a handover review restore it.", concepts: ["pl06.repeated-games"] },
  ],
};

export default lesson;
