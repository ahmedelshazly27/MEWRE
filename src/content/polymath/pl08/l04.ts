import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl08-l04",
  title: "Arguing well: steelmanning and the common fallacies",
  summary:
    "How to disagree so that the best argument wins rather than the loudest person: steelmanning instead of strawmanning (Rapoport's rules), and five moves to recognise and answer calmly: ad hominem, false dilemma, slippery slope, appeal to authority and motte-and-bailey. Each comes with when it is NOT a fallacy, because most of them have a legitimate cousin.",
  minutes: 45,
  takeaway:
    "Win arguments by stating the other side at its strongest, then answering a bad move with a better question rather than a Latin label; most fallacies have a legitimate cousin, so check before you accuse.",
  apply:
    "In your next meeting where you disagree with someone, restate their point first ('Let me check I have your point right...') and wait for their yes before giving yours. Afterwards, note one line on how the conversation changed.",
  objectives: [
    "You can steelman a view you disagree with using Rapoport's rules before rebutting it.",
    "You can recognise ad hominem, false dilemma, slippery slope, appeal to authority and motte-and-bailey in live conversation.",
    "You can tell each fallacy from its legitimate version (relevant credibility, real binary choices, evidenced chains, expert consensus).",
    "You can answer a fallacy with one calm sentence that keeps the relationship.",
  ],
  concepts: [
    { id: "pl08.steelman", name: "Steelmanning vs strawmanning", description: "Restating the strongest version of an opposing view before answering it, instead of attacking a weakened caricature; Rapoport's rules as popularised by Daniel Dennett.", competency: "pl-science", related: ["pl08.motte-bailey"] },
    { id: "pl08.ad-hominem", name: "Ad hominem", description: "Attacking the person instead of the argument; legitimate only when the person's reliability is itself the issue, as with testimony or a conflict of interest.", competency: "pl-science", related: ["pl08.appeal-authority"] },
    { id: "pl08.false-dilemma", name: "False dilemma", description: "Presenting two options as the only ones when others exist.", competency: "pl-science" },
    { id: "pl08.slippery-slope", name: "Slippery slope", description: "Claiming a first step will inevitably lead to an extreme outcome without showing the probability of each link; reasonable when each step is evidenced.", competency: "pl-science" },
    { id: "pl08.appeal-authority", name: "Appeal to authority", description: "Treating a claim as true because of who said it; fallacious when the authority is outside their field or against expert consensus, reasonable as defeasible evidence from a relevant expert body.", competency: "pl-science", related: ["pl08.ad-hominem"] },
    { id: "pl08.motte-bailey", name: "Motte-and-bailey", description: "Advancing a bold, hard-to-defend claim (the bailey) and retreating to a modest, easily defended one (the motte) when challenged, then returning to the bold claim (Shackel, 2005).", competency: "pl-science", related: ["pl08.steelman"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Six moves in an argument",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`In a ministry meeting, a contractor dispute or a diwaniya debate, the person who argues best is rarely the one who names fallacies; it is the one who states the other side fairly, spots a bad move and answers it in one calm sentence. That combination makes you persuasive and respected, especially when you are younger than most of the room. These six ideas are the core toolkit, and each has a legitimate cousin you must not mistake for a fallacy.`,
        },
        {
          kind: "timeline",
          title: "Naming the moves of argument",
          events: [
            { year: -350, label: "Aristotle's Sophistical Refutations", detail: "About 350 BCE: the first catalogue of fallacies." },
            { year: 1066, label: "Norman conquest of England", detail: "Motte-and-bailey castles spread across the country." },
            { year: 1690, label: "Locke's Essay", detail: "Names ad hominem and ad verecundiam arguments." },
            { year: 1980, label: "Rapoport's tit for tat wins", detail: "Axelrod's tournament of cooperation strategies." },
            { year: 1992, label: "Walton's Slippery Slope Arguments", detail: "When a slope argument is reasonable." },
            { year: 2005, label: "Shackel names the motte-and-bailey", detail: "In a critique of postmodernist writing." },
            { year: 2013, label: "Dennett's Intuition Pumps", detail: "Rapoport's rules for criticising fairly." },
            { year: 2014, label: "Scott Alexander popularises the motte", detail: "The term spreads online." },
          ],
          caption: "The catalogue is ancient; the best names for the moves are surprisingly recent.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Rapoport and Dennett?",
          md: md`**Anatol Rapoport** (1911 to 2007) was born in the Russian Empire, moved to the United States as a boy, trained first as a concert pianist and then as a mathematician. He became a leading **game theorist**, the mathematics of strategy and cooperation, and a peace researcher who opposed the nuclear arms race of the Cold War; in 1970 he moved to the University of Toronto. In 1980 he won the political scientist Robert Axelrod's famous computer tournament with the simplest strategy entered, **tit for tat**: cooperate first, then copy what the other side did. **Daniel Dennett** (1942 to 2024) was an American philosopher at Tufts University who wrote on the mind, consciousness and evolution. In *Intuition Pumps* (2013) he set out four rules for criticising an opponent fairly and credited them to Rapoport.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Where did 'steelman' come from?",
          md: md`The word grew up from about the late 2000s in online communities devoted to clear thinking and debate, often called the **rationalist** community (for example the discussion site LessWrong, started in 2009), as the deliberate opposite of the old "straw man": a figure of straw that looks like an opponent and is easy to knock down. Nobody is sure who first used it. You do not need the history to use the idea, but it helps to know that the word is recent and informal, so in a formal meeting "let me state your case at its strongest" may land better than "let me steelman you".`,
        },
        {
          kind: "md",
          md: md`### 1. Steelmanning vs strawmanning

**Statement to memorise:** before you argue against a view, state its strongest version so well that its holder would accept your summary.

- **Origin:** the **straw man** (attacking a weak caricature) is an old term in English. **Steelman** is a modern coinage, spread in online rationalist and debate communities from around the late 2000s; its exact first use is uncertain. The method behind it is **Rapoport's rules**, named after the game theorist Anatol Rapoport and set out by the philosopher **Daniel Dennett** in *Intuition Pumps and Other Tools for Thinking* (2013). In paraphrase: (1) restate the other position so clearly and fairly that they wish they had put it that way; (2) list where you agree, especially on anything not widely agreed; (3) mention anything you learned from them; (4) only then rebut.
- **Why it holds:** people listen to someone who has shown they understand. And if you beat only a weak version, you have not tested your own view.
- **Evidence strength:** a **normative practice**, not an experimental finding; widely recommended in philosophy, law and negotiation.
- **Limits:** do not steelman into a position the person does not hold, and do not spend so long on it that your own point is lost. Some claims are not worth steelmanning (Brandolini's law, lesson 3).
- **Example:** a director says "solar is unreliable for Kuwait". Strawman: "So you think we should never build any solar?" Steelman: "Your concern, as I understand it, is that output collapses in dust storms and after sunset, exactly when the evening peak arrives, so the grid still needs firm capacity. Is that right?"
- **Say it well:** "Let me check I have your point right before I respond..."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was John Locke?",
          md: md`**John Locke** (1632 to 1704) was an English philosopher and doctor. As a boy he lived through the English Civil War, in which Parliament fought the king and King Charles I was executed in 1649. Suspected of plotting against a later king, he spent years in exile in the Netherlands and returned after the **Glorious Revolution** of 1688, when Parliament replaced King James II with William and Mary. In 1689 and 1690 he published his two most famous works: *Two Treatises of Government*, whose ideas of consent and natural rights later inspired the American Declaration of Independence (1776), and *An Essay Concerning Human Understanding*, on how we come to know things, where he named several kinds of argument, including *ad hominem* and *ad verecundiam*.`,
        },
        {
          kind: "md",
          md: md`### 2. Ad hominem

**Statement to memorise:** attacking the person instead of the argument does not show the argument is wrong.

- **Origin:** Latin, "to the person". John Locke discussed *argumentum ad hominem* in *An Essay Concerning Human Understanding* (1690) in an older sense (pressing someone with the consequences of their own principles); the modern sense of a personal attack became standard later. Aristotle's *Sophistical Refutations* is the classic early catalogue of fallacies.
- **Why it holds:** an argument's validity and its evidence do not depend on who states it. Forms: **abusive** (insults), **circumstantial** ("you would say that, you work for them"), **tu quoque** ("you do it too").
- **Evidence strength:** **solid** as logic.
- **Limits:** when you rely on someone's **testimony** (not their argument), their reliability and **conflict of interest** are relevant. "The consultant who wrote this is paid by the bidder" does not refute the analysis, but it is a good reason to check the numbers independently.
- **Example:** "He is too young to understand electricity markets" is ad hominem; "his model has no evening-peak constraint" is an argument.
- **Say it well:** "Leave who said it aside for a moment: is the number right?"`,
        },
        {
          kind: "explain",
          prompt: "Why is 'the consultant is paid by the bidder' a good reason to check his numbers, but not a refutation of them?",
          answer: "Whether an argument is valid, or a number is right, does not depend on who produced it, so pointing at his employer leaves the analysis untouched. But when you rely on someone's testimony or work you cannot fully check, his incentives affect how much you should trust it without checking. So the conflict of interest changes how much verification you need, not whether the conclusion is true; the right response is an independent check.",
        },
        {
          kind: "md",
          md: md`### 3. False dilemma

**Statement to memorise:** two options are offered as the only ones when others exist.

- **Origin:** a classic fallacy of informal logic, also called false dichotomy or black-and-white thinking; no single author.
- **Why it holds:** it frames the choice so that rejecting one option forces acceptance of the other.
- **Evidence strength:** **solid** as logic.
- **Limits:** some choices really are binary (a tender is awarded or cancelled; a vote is yes or no). The fallacy is pretending a range of options is a pair.
- **Example:** "Either we sign with this EPC contractor this week or the project fails." Other options: a short extension, the second-ranked bidder, a revised scope.
- **Say it well:** "Are those really the only two options? What would a third one look like?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Douglas Walton?",
          md: md`**Douglas Walton** (1942 to 2020) was a Canadian philosopher who spent his career on how people actually argue in everyday life, in law, politics and medicine, writing dozens of books. His central point was that many classic "fallacies" are reasonable arguments used badly: an appeal to an expert, or a warning about where a first step may lead, can be perfectly sensible if the right questions are answered. His 1992 book *Slippery Slope Arguments* set out those questions for slope arguments.`,
        },
        {
          kind: "md",
          md: md`### 4. Slippery slope

**Statement to memorise:** claiming a first step will inevitably lead to an extreme outcome, without showing that each step is likely.

- **Origin:** a long-standing argument form; the logician Douglas Walton wrote a detailed study (*Slippery Slope Arguments*, 1992) showing when it is reasonable.
- **Why it holds:** the probability of a chain is the **product** of its links. Five steps that are each 70% likely give $0.7^5 \approx 0.17$: the extreme end is unlikely even if every step sounds plausible.
- **Evidence strength:** the fallacious form is **solid** logic; the **reasonable form** exists: if each link is evidenced (precedent, incentives, legal mechanism), a slope argument can be sound.
- **Limits:** do not dismiss every "this will lead to that" as fallacious; ask for the links.
- **Example:** "If we allow one contract variation, every contractor will demand variations and the budget will explode." Ask: what mechanism makes the next step likely, and what controls exist (the variation procedure, the engineer's approval)?
- **Say it well:** "What would have to happen at each step for us to end up there?"`,
        },
        {
          kind: "explain",
          prompt: "Why can a chain of steps that each sound plausible lead to an end point that is unlikely?",
          answer: "For the end point to happen, every link has to happen, so their probabilities multiply. Five links at 70% each sound likely one by one, but together give about 17%. A slope argument usually presents each step vividly and never multiplies them, which makes the extreme outcome feel far more likely than it is. Asking 'how likely is each step, and which one do we control?' brings the arithmetic back.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What are the IEA and the IPCC?",
          md: md`The **International Energy Agency (IEA)** was founded in Paris in 1974 by oil-importing industrial countries after the **1973 oil crisis**: during the Arab-Israeli war of October 1973, Arab oil producers, Kuwait among them, cut output and stopped shipments to the United States and some other countries, and oil prices roughly quadrupled. The IEA was set up to coordinate emergency oil stocks; today it is best known for its energy data and its annual *World Energy Outlook*. Its forecasts have been criticised, for example for underestimating how fast solar would grow. The **Intergovernmental Panel on Climate Change (IPCC)** was created in 1988 by two United Nations bodies; it does no research of its own but assesses thousands of published studies, and governments approve its summaries. Both are examples of expert bodies whose consensus is legitimate evidence, though not beyond question.`,
        },
        {
          kind: "md",
          md: md`### 5. Appeal to authority

**Statement to memorise:** a claim is not true because an authority said it; it is fallacious when the authority is outside their field or against the consensus of experts.

- **Origin:** Latin *argumentum ad verecundiam* ("argument from respect"), a label used by Locke (1690).
- **Why it holds:** expertise is field-specific, and individuals err; truth depends on evidence.
- **Evidence strength:** **solid** as logic, with a crucial qualification: **relying on genuine expert consensus is reasonable**. You cannot check everything yourself; citing the IEA or IPCC on their subject is legitimate evidence, though defeasible.
- **Limits:** the fallacy is (a) an authority outside their field (a famous surgeon on grid stability), (b) a lone expert against the consensus, (c) treating authority as final ("the minister said so, so it is technically correct").
- **Example:** "A famous investor says hydrogen will replace batteries for everything" is an appeal to authority outside the evidence. "The IEA's analysis shows X, here is the reasoning" is a legitimate citation.
- **Say it well:** "He's brilliant in his field; on this question, what do the energy-system studies say?"`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who named the motte-and-bailey, and what is the castle?",
          md: md`A **motte-and-bailey castle** was a cheap, fast castle common in northern Europe in the eleventh and twelfth centuries and built all over England after the Norman conquest of 1066: a steep earth mound with a wooden tower on top (the **motte**) next to a fenced courtyard with houses, stables and workshops (the **bailey**). **Nicholas Shackel**, a British philosopher at Cardiff University, borrowed the image in 2005 to criticise some **postmodernist** writing, a late-twentieth-century movement in the humanities that was sceptical of claims to objective truth: bold claims such as "reality is a social construction" were, he argued, defended by retreating to truisms such as "our ideas about reality are shaped by society". The American psychiatrist **Scott Alexander**, through his blog *Slate Star Codex*, spread the term widely from 2014.`,
        },
        {
          kind: "md",
          md: md`### 6. Motte-and-bailey

**Statement to memorise:** someone defends a bold claim by retreating to a modest one when challenged, then returns to the bold claim when the challenge passes.

- **Origin:** the philosopher **Nicholas Shackel**, "The Vacuity of Postmodernist Methodology", *Metaphilosophy* (2005); popularised by the blogger Scott Alexander around 2014. The image is a medieval castle: the **bailey** is the pleasant, valuable but hard-to-defend land; the **motte** is the tower you run to when attacked.
- **Why it holds:** two claims share the same words; the modest one is easy to defend, so the speaker appears to win while the bold one is never defended.
- **Evidence strength:** **solid** as an analysis of argument; it is a named pattern rather than a formal fallacy.
- **Limits:** people often hold the modest version sincerely and phrase it badly. Ask, do not accuse.
- **Example:** bailey: "solar cannot work in Kuwait". Challenged with Shagaya's operating plants, motte: "well, dust reduces output". Everyone agrees with the motte; the bailey has quietly been abandoned, until it reappears next week.
- **Say it well:** "I agree dust reduces output. So are we saying solar has costs to manage, rather than that it cannot work here?"`,
        },
        {
          kind: "explain",
          prompt: "Why does the motte-and-bailey let a speaker seem to win an argument without ever defending the bold claim?",
          answer: "The bold and the modest claim are phrased in similar words, so when the critic attacks the bold one, the speaker defends the modest one, which nobody disputes. The critic appears to have been answered, and the audience remembers the bold claim as having survived the challenge. The fix is to separate the two in plain words: agree with the modest version and ask whether the bold one is still being claimed.",
        },
        {
          kind: "md",
          md: md`### Fallacy or legitimate? The cousins

| Move | Fallacious form | Legitimate cousin | Test question |
|---|---|---|---|
| Ad hominem | "Ignore him, he's young." | "He is paid by the bidder, so let's verify his numbers." | Is their reliability actually what we rely on? |
| False dilemma | "Sign now or fail." | A genuine yes or no decision. | What would a third option look like? |
| Slippery slope | "One variation and the budget explodes." | Each step evidenced by mechanism or precedent. | How likely is each link? |
| Appeal to authority | A celebrity investor on grid physics. | The consensus of the relevant expert body. | Is this their field, and do other experts agree? |
| Motte-and-bailey | Bold claim, retreat, return. | Clarifying a badly phrased claim once and keeping it. | Which version are you actually claiming? |
| Strawman | Attack a weak version. | Steelman, then rebut. | Would they accept my summary? |`,
        },
        {
          kind: "flow",
          title: "Answering a bad move in a live discussion",
          steps: [
            { label: "Pause", detail: "Do not react to the tone" },
            { label: "Restate", detail: "Steelman their point; get a yes" },
            { label: "Name the gap", detail: "In plain words, not the Latin label" },
            { label: "Offer the better question", detail: "Third option, the links, the evidence" },
            { label: "Return to the decision", detail: "What do we do next?" },
          ],
          caption: "Naming the fallacy aloud ('that's ad hominem') usually loses the room; asking the better question wins it.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking an argument apart",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A meeting about a rooftop solar programme",
          given: md`In a ministry meeting about a rooftop solar programme for government buildings, a senior colleague says: "Every consultant pushing this is selling panels. Either we build big central plants or we waste money on rooftops. If we start with ministries, next every house will want subsidies and the budget will collapse. Even [a well-known businessman] says rooftop solar is a fad."`,
          steps: [
            { md: md`**Steelman first:** the strongest concern is cost-effectiveness and fiscal risk: rooftop systems cost more per kW than utility plants, and subsidy schemes can grow beyond plan. Say it back: "Your concern is that rooftops cost more per unit and that a subsidy could grow out of control. Fair?"` },
            { md: md`**Ad hominem (circumstantial):** "consultants are selling panels" is a reason to check their numbers, not a refutation of them. Reply: "Fair point on incentives: let's have the cost numbers checked by someone with nothing to sell."` },
            { md: md`**False dilemma:** central plants and rooftops are not exclusive; most countries do both, for different reasons (roof space on large public buildings, reduced network losses). Reply: "Could we do both, with rooftops limited to the largest buildings first?"` },
            { md: md`**Slippery slope:** from ministries to subsidies for every house needs several decisions, each of which the ministry controls. Reply: "Extending it to homes would be a separate decision; we can write the pilot so it doesn't commit us."` },
            { md: md`**Appeal to authority:** a businessman's opinion on rooftop economics is not evidence; a cost study is. Reply: "What do the cost figures for similar buildings say?"` },
          ],
          result: md`Four bad moves, one legitimate concern. By steelmanning the concern (cost and fiscal risk) and answering each move with a question, you keep the senior colleague's respect and move the meeting to the real issue: a costed, limited pilot.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: how steep is the slope?",
          given: md`Someone argues that approving one contract extension will lead, through four further steps, to a total budget overrun. You judge each of the five links to be 60% likely and independent.`,
          steps: [
            { md: md`Probability of the full chain $= 0.6^5$.` },
            { md: md`= **0.078**, about 8%.`, hidden: true, check: { prompt: "Probability of the full chain (fraction)", answer: 0.078, tolerance: { abs: 0.002 } } },
            { md: md`If a control (for example the engineer's approval) cuts one link to 20%, the chain becomes $0.6^4 \times 0.2$.` },
            { md: md`= **0.026**, about 2.6%.`, hidden: true, check: { prompt: "Probability with the control (fraction)", answer: 0.026, tolerance: { abs: 0.001 } } },
          ],
          result: md`Plausible-sounding links multiply into an unlikely end. The useful response is not "that's a slippery slope" but "which link do we control?"`,
        },
        { kind: "scenario", scenario: "pl08-s1" },
      ],
    },
    {
      layer: "field",
      title: "Arguing in the ministry and the diwaniya",
      blocks: [
        {
          kind: "md",
          md: md`### Phrases to keep ready

| Situation | Instead of... | Say... |
|---|---|---|
| Before disagreeing | "No, that's wrong." | "Let me make sure I've got your point: you're saying... Is that fair?" |
| Ad hominem | "That's an ad hominem." | "Let's leave who said it aside: is the number right?" |
| False dilemma | "False dichotomy." | "Are those the only two options? What about...?" |
| Slippery slope | "Slippery slope fallacy." | "What would make each step happen? Which one can we control?" |
| Appeal to authority | "Argument from authority." | "He knows his field well; what does the evidence on this say?" |
| Motte-and-bailey | "You're retreating." | "I agree with that version. Are we also saying the stronger one?" |
| Ending well | "So I win." | "So we agree on X; the open question is Y. Shall we get the data?" |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Fallacy-spotting as a weapon.** Shouting Latin labels makes you look pedantic and puts the other person on the defensive. Ask the better question instead.
- **The fallacy fallacy.** An argument that contains a fallacy can still have a true conclusion. Refuting the reasoning does not refute the claim.
- **Mistaking legitimate cousins for fallacies.** Citing expert consensus, noting a conflict of interest, or warning about an evidenced chain of consequences is reasonable.
- **Strawmanning an elder in a diwaniya.** Exaggerating his view to score a point costs you far more respect than losing the argument would.
- **Steelmanning forever.** State the strong version, get the yes, then make your point clearly.`,
        },
        {
          kind: "checklist",
          title: "Before you reply in a heated discussion",
          items: [
            "Can I state their strongest point in one sentence that they would accept?",
            "Where do we actually agree?",
            "Is the attack on the argument or on the person?",
            "Are there more than two options?",
            "If a chain of consequences is claimed, how likely is each link?",
            "Is the cited authority speaking within their field and with the consensus?",
            "Which version of the claim is being defended: the bold one or the modest one?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl08-l04-p1",
            type: "short",
            prompt: md`In a diwaniya, an older man says: "Electric cars are useless in Kuwait. My cousin's one broke down in the heat, and anyway, either we stay with petrol or we ruin the oil economy." Write your spoken reply (4 to 6 sentences) that shows respect for his age, steelmans his concern, gently answers the anecdote and the false dilemma, and ends on a point of agreement or an open question. Do not use the names of any fallacies.`,
            rubric: [
              "Opens with clear respect appropriate to an elder in a diwaniya (no correction in the first sentence).",
              "Steelmans the real concern (heat, reliability, service network, and the importance of oil to the economy).",
              "Answers the single anecdote gently by asking about wider evidence (many cars, several years).",
              "Opens a third option to the false dilemma (gradual adoption alongside petrol, the oil economy not depending on domestic car fuel alone).",
              "Ends on agreement or a genuine open question, without naming fallacies or lecturing.",
            ],
            modelAnswer: md`"Wallah, you have a point: our summers are hard on any car, and if the service centres are not ready, people will suffer like your cousin did. I would want to know how the batteries do over several summers across many cars, not just one, before I believed either side. But I don't think it has to be petrol or nothing: it could come gradually, next to petrol cars, and most of our oil is exported anyway rather than burned in our own cars. Maybe the real question is whether the dealers here can handle the heat and the servicing. What did your cousin's dealer say about it?"`,
            explanation: md`Respect first, then the strongest version of his concern, then wider evidence for the anecdote and a third option for the dilemma, and a closing question that keeps him in the conversation.`,
            concepts: ["pl08.steelman", "pl08.false-dilemma"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl08-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl08-s1",
      title: "The tariff debate in the directorate",
      context: "You present a proposal for a feed-in tariff pilot for small commercial rooftops. An experienced director, respected and older than you, pushes back in front of the team.",
      start: "n1",
      concepts: ["pl08.steelman", "pl08.ad-hominem", "pl08.false-dilemma", "pl08.motte-bailey"],
      nodes: {
        n1: {
          md: md`The director says: "With respect, you have been here three years. People who have not lived through a fiscal crisis always want to spend. Either we protect the budget or we play with tariffs." How do you respond?`,
          choices: [
            { text: "\"Experience matters, and I take the budget concern seriously. If I have it right, the worry is that a tariff commitment could grow beyond what we can afford. Is that the core of it?\"", next: "n2", score: 10, feedback: "You absorb the ad hominem without reacting, steelman the real concern and get him to confirm it." },
            { text: "\"With respect, my age has nothing to do with the numbers.\"", next: "n2", score: 5, feedback: "Logically correct but it challenges him in public; it scores the point and loses the room." },
            { text: "Stay silent and move to the next slide.", next: "n2", score: 2, feedback: "The false choice now stands unanswered in everyone's mind." },
          ],
        },
        n2: {
          md: md`He nods: "Yes, the commitment is the problem. Once you give a tariff, you can never take it back." What next?`,
          choices: [
            { text: "\"Then let's design it so it can't run away: a capped pilot, a fixed number of megawatts, a review date, and a tariff that applies only to new entrants after review. That protects the budget and tests the idea.\"", next: "n3", score: 10, feedback: "You answer the false dilemma with a third option that meets his concern directly." },
            { text: "\"That's a slippery slope argument.\"", next: "n3", score: 3, feedback: "Naming the fallacy invites a fight; and his point has a legitimate core (tariffs are politically hard to reverse)." },
            { text: "\"Other countries do it, so we should too.\"", next: "n3", score: 4, feedback: "An appeal to others' practice without the evidence; it does not answer his concern about commitment." },
          ],
        },
        n3: {
          md: md`Later a colleague supports you, saying "rooftop solar will pay for itself everywhere in Kuwait". The director challenges it, and the colleague retreats: "Well, I just mean it can make sense on some buildings." What do you say?`,
          choices: [
            { text: "\"I agree with the second version, and that's what the pilot tests: on which buildings it pays. I wouldn't claim it pays everywhere.\"", score: 10, feedback: "You spot the motte-and-bailey on your own side and keep only the defensible claim, which earns the director's trust." },
            { text: "Say nothing; the colleague is on your side.", score: 3, feedback: "The bold claim will return later and damage your credibility when it fails." },
            { text: "\"He's right, rooftop solar pays everywhere.\"", score: 0, feedback: "You defend the bailey and turn a reasonable pilot into an indefensible promise." },
          ],
        },
      },
    },
  ],
  quiz: [
    {
      id: "pl08-l04-q1",
      type: "mcq",
      prompt: "What is the first of Rapoport's rules, as set out by Dennett?",
      options: [
        "Find the weakest point in the opponent's argument.",
        "Restate their position so clearly and fairly that they would wish they had put it that way.",
        "Cite the most respected authority on your side.",
        "List the fallacies they committed.",
      ],
      answer: 1,
      explanation: md`Then list points of agreement, mention what you learned, and only then rebut.`,
      concepts: ["pl08.steelman"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl08-l04-q2",
      type: "mcq",
      prompt: "\"I agree dust reduces output\" is offered after \"solar cannot work in Kuwait\" was challenged. Which pattern is this?",
      options: ["Slippery slope", "Motte-and-bailey", "False dilemma", "Ad hominem"],
      answer: 1,
      explanation: md`The bold claim (bailey) is swapped for the modest, defensible one (motte) under challenge.`,
      concepts: ["pl08.motte-bailey"],
      difficulty: 1,
    },
    {
      id: "pl08-l04-q3",
      type: "multi",
      prompt: "Which of these are LEGITIMATE moves, not fallacies? (Select all that apply.)",
      options: [
        "Noting that a consultant is paid by the bidder, as a reason to verify the numbers independently",
        "Citing the consensus of a relevant expert body on its own subject",
        "Dismissing an argument because the speaker is young",
        "Arguing that a first step makes a second likely, with evidence for the mechanism",
        "Treating a minister's statement as technically correct because of his rank",
      ],
      answer: [0, 1, 3],
      explanation: md`Conflict of interest is relevant to testimony; expert consensus is legitimate defeasible evidence; an evidenced chain is a sound slope argument. Age and rank are not evidence.`,
      concepts: ["pl08.ad-hominem", "pl08.appeal-authority", "pl08.slippery-slope"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl08-l04-q4",
      type: "numeric",
      prompt: md`A slippery-slope argument has four links, each judged 70% likely and independent. What is the probability of the full chain, as a percentage? (one decimal)`,
      answer: 24.0,
      tolerance: { abs: 0.2 },
      unit: "%",
      explanation: md`$0.7^4 = 0.2401$, about 24%. Each plausible link makes the endpoint less likely.`,
      concepts: ["pl08.slippery-slope"],
      difficulty: 2,
    },
    {
      id: "pl08-l04-q5",
      type: "decision",
      prompt: md`A contractor's manager says in a progress meeting: "Either you approve the extension of time now, or we stop work." What is the best response?`,
      options: [
        { text: "Approve it to avoid the stoppage.", score: 0.2, feedback: "You accept a false dilemma under pressure and skip the contractual process." },
        { text: "\"Those aren't the only options. Please submit the claim under the contract's procedure with the delay analysis; we'll review it within the contractual period, and work continues meanwhile.\"", score: 1, feedback: "You open the real options and return the discussion to the contract's process." },
        { text: "\"That's a false dichotomy and I won't be threatened.\"", score: 0.4, feedback: "Correct diagnosis, poor delivery; it escalates without giving a path forward." },
      ],
      explanation: md`The answer to a false dilemma is a concrete third option, delivered calmly.`,
      concepts: ["pl08.false-dilemma"],
      difficulty: 2,
    },
    {
      id: "pl08-l04-q6",
      type: "mcq",
      prompt: "Who introduced the term 'motte-and-bailey' for this pattern of argument?",
      options: ["Daniel Dennett, 2013", "Nicholas Shackel, 2005", "John Locke, 1690", "Karl Popper, 1934"],
      answer: 1,
      explanation: md`Shackel, in "The Vacuity of Postmodernist Methodology" (Metaphilosophy, 2005); Scott Alexander popularised it around 2014.`,
      concepts: ["pl08.motte-bailey"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl08-l04-f1", front: "Steelman vs strawman", back: "Steelman: restate the strongest version before answering. Strawman: attack a weakened caricature.", concepts: ["pl08.steelman"] },
    { id: "pl08-l04-f2", front: "Rapoport's first rule (as set out by Dennett, 2013)", back: "Restate the other position so clearly and fairly that they wish they had put it that way.", concepts: ["pl08.steelman"] },
    { id: "pl08-l04-f3", front: "Ad hominem: three forms", back: "Abusive (insult), circumstantial (\"you would say that\"), tu quoque (\"you do it too\").", concepts: ["pl08.ad-hominem"] },
    { id: "pl08-l04-f4", front: "When is a person's credibility relevant?", back: "When you rely on their testimony, not their argument: then conflicts of interest matter.", concepts: ["pl08.ad-hominem"] },
    { id: "pl08-l04-f5", front: "Reply to a false dilemma", back: "\"Are those the only two options? What would a third one look like?\"", concepts: ["pl08.false-dilemma"] },
    { id: "pl08-l04-f6", front: "Slippery slope arithmetic", back: md`Links multiply: five links at 70% give $0.7^5 \approx 17\%$.`, concepts: ["pl08.slippery-slope"] },
    { id: "pl08-l04-f7", front: "Appeal to authority: when fallacious", back: "Authority outside their field, a lone expert against consensus, or rank treated as proof.", concepts: ["pl08.appeal-authority"] },
    { id: "pl08-l04-f8", front: "Motte-and-bailey", back: "Bold claim (bailey), retreat to a modest one (motte) when challenged, return later (Shackel, 2005).", concepts: ["pl08.motte-bailey"] },
    { id: "pl08-l04-f9", front: "Reply to a motte-and-bailey", back: "\"I agree with that version. Are we also saying the stronger one?\"", concepts: ["pl08.motte-bailey"] },
    { id: "pl08-l04-f10", front: "The fallacy fallacy", back: "A bad argument for a conclusion does not make the conclusion false.", concepts: ["pl08.steelman"] },
    { id: "pl08-l04-f11", front: "Rapoport's rules: what is the last step, after restating, agreeing and acknowledging what you learned?", back: "Only then, rebut.", concepts: ["pl08.steelman"] },
    { id: "pl08-l04-f12", front: "When is a slippery-slope argument reasonable?", back: "When each link in the chain is evidenced by a mechanism or a precedent.", concepts: ["pl08.slippery-slope"] },
    { id: "pl08-l04-f13", front: "When is citing an authority legitimate rather than a fallacy?", back: "When it is the consensus of the relevant expert body on its own subject, treated as strong but revisable evidence.", concepts: ["pl08.appeal-authority"] },
    { id: "pl08-l04-f14", front: "A contractor says 'approve the extension now or we stop work'. What is the calm reply to this false dilemma?", back: "Open a third option: submit the claim under the contract procedure, we review it in the contractual period, and work continues meanwhile.", concepts: ["pl08.false-dilemma"] },
  ],
};

export default lesson;
