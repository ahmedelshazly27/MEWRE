import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl08-l03",
  title: "Razors and burdens: Occam, Hitchens, Sagan, Brandolini, Sturgeon",
  summary:
    "Five short rules for deciding what to believe and where to spend your attention: Occam's razor (prefer the explanation with fewer assumptions), Hitchens's razor (the burden of proof is on the claimant), the Sagan standard (extraordinary claims need extraordinary evidence, made precise with Bayes in odds form), Brandolini's law (refuting nonsense costs far more than producing it) and Sturgeon's law (most of everything is mediocre, so judge a field by its best).",
  minutes: 45,
  takeaway:
    "Check the ordinary explanation first, make the claimant carry the burden of proof, demand evidence in proportion to how surprising a claim is, pick your rebuttals by reach and harm, and judge a field by its best work.",
  apply:
    "This week, when someone offers you a surprising claim (a vendor, a forward, a news story), write down your rough prior and what independent evidence would move it to 50%. Then decide, using reach and harm, whether a reply is worth your time.",
  objectives: [
    "You can state each of the five rules with its origin, its mechanism and its limits.",
    "You can correct the common misattribution of the 'entities must not be multiplied' wording to Ockham.",
    "You can use Bayes in odds form to show how much evidence an extraordinary claim needs.",
    "You can decide when to rebut a false claim and when Brandolini's law says to let it go.",
  ],
  concepts: [
    { id: "pl08.occams-razor", name: "Occam's razor", description: "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions; a heuristic for choosing, not a law that nature is simple.", competency: "pl-science", related: ["pl08.sagan-standard"] },
    { id: "pl08.hitchens-razor", name: "Hitchens's razor", description: "What can be asserted without evidence can be dismissed without evidence: the burden of proof lies with the person making the claim.", competency: "pl-science", related: ["pl08.sagan-standard", "pl08.brandolini"] },
    { id: "pl08.sagan-standard", name: "Sagan standard", description: "Extraordinary claims require extraordinary evidence: the lower the prior probability, the stronger the evidence (likelihood ratio) needed to make the claim probable.", competency: "pl-science", related: ["pl08.occams-razor", "pl08.hitchens-razor"] },
    { id: "pl08.brandolini", name: "Brandolini's law", description: "The energy needed to refute nonsense is an order of magnitude greater than the energy needed to produce it (Alberto Brandolini, 2013).", competency: "pl-science", related: ["pl08.hitchens-razor"] },
    { id: "pl08.sturgeon", name: "Sturgeon's law", description: "Ninety percent of everything is crud: every field has mostly mediocre output, so judge a field by its best work, not its average.", competency: "pl-science" },
  ],
  sections: [
    {
      layer: "theory",
      title: "Five rules for belief and attention",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Your attention is the scarcest thing you have. Vendors, consultants, social media and well-meaning relatives send you claims all day. These five rules tell you which explanation to prefer, who has to prove what, how much proof a surprising claim needs, when a rebuttal is worth the effort, and why a bad sample of a field should not put you off the whole field. They are also among the most quotable ideas in the whole track, so getting their origins right matters.`,
        },
        {
          kind: "timeline",
          title: "Where the five rules come from",
          events: [
            { year: 1320, label: "William of Ockham at work", detail: "Oxford and then Avignon, in the 1320s." },
            { year: 1639, label: "John Punch's famous wording", detail: "'Entities must not be multiplied beyond necessity'." },
            { year: 1748, label: "Hume's essay on miracles", detail: "Belief should be proportioned to the evidence." },
            { year: 1958, label: "Sturgeon's law in print", detail: "Venture Science Fiction magazine." },
            { year: 1978, label: "Truzzi: extraordinary claims, extraordinary proof", detail: "Two years before Sagan made the line famous." },
            { year: 1980, label: "Carl Sagan's Cosmos", detail: "The Sagan standard reaches a mass audience." },
            { year: 1998, label: "Wakefield's MMR paper", detail: "A false claim that took years to refute." },
            { year: 2007, label: "Hitchens's God Is Not Great", detail: "The razor in its best-known setting." },
            { year: 2013, label: "Brandolini's post", detail: "The bullshit asymmetry principle." },
          ],
          caption: "Rules of thought from a medieval friar, an Enlightenment philosopher, a science-fiction writer and a software consultant.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was William of Ockham?",
          md: md`**William of Ockham** (about 1287 to 1347) was born in the village of Ockham in Surrey, England, and became a **Franciscan** friar, a member of the religious order founded by Francis of Assisi that took vows of poverty. He studied and taught at **Oxford** in the age of the **scholastics**, Christian scholars who used Aristotle's logic to reason about God and nature. In 1324 he was summoned to the papal court, then based at **Avignon** in France, to answer charges about his teaching. There he sided with Franciscan leaders in a bitter dispute with Pope John XXII over whether Christ and his followers owned property. In 1328 he fled to the protection of the Holy Roman Emperor, Louis of Bavaria, and lived in Munich until his death. His habit of cutting away unnecessary assumptions gave the razor its name centuries later.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Aristotle?",
          md: md`**Aristotle** (384 to 322 BCE) was a Greek philosopher, a student of Plato in Athens and later tutor to the young Alexander the Great. He wrote on logic, physics, biology, ethics, politics and rhetoric, and for about two thousand years he was the starting point of learning. In Abbasid Baghdad his works were translated into Arabic and he became known as **al-Mu'allim al-Awwal**, the First Teacher; commentators such as Ibn Sina and Ibn Rushd shaped how medieval Europe later read him in Latin. So when this module says an idea "goes back to Aristotle", it means it sits at the root of both the Islamic and the European traditions of reasoning.`,
        },
        {
          kind: "md",
          md: md`### 1. Occam's razor

**Statement to memorise:** among explanations that fit the evidence equally well, prefer the one that needs fewer assumptions.

- **Origin:** named after **William of Ockham** (c. 1287 to 1347), an English Franciscan philosopher. His own wording was along the lines of *numquam ponenda est pluralitas sine necessitate* ("plurality should never be posited without necessity"). The famous form *entia non sunt multiplicanda praeter necessitatem* ("entities must not be multiplied beyond necessity") **does not appear in his surviving works**; it is usually traced to the Irish Franciscan John Punch (1639). The principle is older: Aristotle and Ptolemy stated versions of it. The name "Occam's razor" dates from the 19th century.
- **Why it holds:** every extra assumption is another thing that could be false, so a story with more parts is, other things equal, less probable. In statistics, a model with more adjustable parameters can fit noise (**overfitting**) and then predict badly. Bayesian model comparison penalises flexible models automatically.
- **Evidence strength:** **solid as a heuristic**, built into statistics and machine learning. **Misquoted** when stated as "the simplest explanation is usually right": the razor compares explanations that fit the evidence equally well, and it says nothing about nature being simple.
- **Limits:** it is a tie-breaker, not a proof. Reality is often complicated (quantum mechanics replaced simpler classical physics because it fitted more evidence). Hanlon's razor, a cousin ("never attribute to malice what is adequately explained by stupidity", usually credited to Robert J. Hanlon in a 1980 joke book), is a useful default for colleagues but not a rule.
- **Example:** an inverter trips every afternoon at 14:00 in July. Explanation A: overheating at peak ambient temperature. Explanation B: a grid operator deliberately targeting your plant. A needs one ordinary assumption; check it first.
- **Say it well:** "Let's start with the boring explanation; if the data rules it out, we'll look further."`,
        },
        {
          kind: "explain",
          prompt: "Why can a model with more adjustable parts fit last year's data better but predict next year's worse?",
          answer: "Every extra adjustable part lets the model bend towards the particular ups and downs of the data it was fitted to, including the random noise. Noise does not repeat, so next year the model is following patterns that were never real and predicts badly. A simpler model cannot chase the noise, so if it fits the past almost as well, it usually predicts better. That is Occam's razor in statistical form.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Christopher Hitchens?",
          md: md`**Christopher Hitchens** (1949 to 2011) was a British-born journalist and essayist who moved to the United States in 1981 and became a US citizen in 2007. He was known as a fierce debater and a sharp, often provocative writer on politics, literature and religion. After the attacks of 11 September 2001, he became one of a group of writers called the **New Atheists** (with Richard Dawkins, Sam Harris and Daniel Dennett) who argued publicly against religion; *God Is Not Great* (2007) was his best-selling book on the subject. Many religious thinkers and philosophers replied that faith is not offered as a laboratory claim, and that debate continues. The burden-of-proof principle he restated is much older: the Latin form, *quod gratis asseritur, gratis negatur*, comes from the medieval schools.`,
        },
        {
          kind: "md",
          md: md`### 2. Hitchens's razor

**Statement to memorise:** what can be asserted without evidence can be dismissed without evidence.

- **Origin:** the British-American journalist **Christopher Hitchens**. The line appears in his writing in 2003 and in his book *God Is Not Great* (2007). It restates an old legal and philosophical principle: the **burden of proof** lies on the one who asserts (in Latin, *quod gratis asseritur, gratis negatur*).
- **Why it holds:** if anyone could force you to disprove any claim, you would spend your life refuting inventions. Putting the burden on the claimant keeps the cost of a claim with the person making it.
- **Evidence strength:** a **normative rule** of argument, not an empirical finding; widely accepted in law, science and procurement ("the bidder must demonstrate compliance").
- **Limits:** dismissing a claim is not the same as proving it false. And in safety matters, the burden can sensibly shift: if someone reports a gas smell, you check first and ask for evidence later. Hitchens used it in debates about religion; using it on someone's faith at a family gathering will end the conversation, not win it.
- **Example:** a bidder writes "our modules suffer negligible degradation in desert conditions" with no test data. You do not need to prove otherwise; the claim simply does not score.
- **Say it well:** "Happy to consider it once we see the data; until then, we can't count it."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Carl Sagan, and who was Truzzi?",
          md: md`**Carl Sagan** (1934 to 1996) was an American astronomer at Cornell University who worked on NASA's missions to the planets, including the Viking landers on Mars and the Voyager probes, for which he helped design the Golden Record of sounds and images from Earth. His thirteen-part television series *Cosmos* (1980), shown on American public television and around the world, became one of the most watched science programmes ever and made him the best-known scientist on television. **Marcello Truzzi** (1935 to 2003) was an American sociologist who studied claims of the paranormal; he had helped found a sceptics' committee in 1976 but left it because he wanted claims investigated more openly. His 1978 line about extraordinary proof is the earliest close version of the Sagan standard.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Hume and Laplace?",
          md: md`Both belong to the **Enlightenment**, the eighteenth-century movement in Europe that tried to base knowledge, politics and morals on reason and evidence rather than tradition. **David Hume** (1711 to 1776) was a Scottish philosopher in Edinburgh. In his essay "Of Miracles" (1748) he argued that a wise person proportions belief to the evidence, so testimony for an event that breaks the laws of nature must be weighed against all the experience that supports those laws; religious philosophers have argued against his conclusion ever since. **Pierre-Simon Laplace** (1749 to 1827) was a French mathematician and astronomer, briefly a minister under Napoleon, who built much of probability theory. He wrote that the weight of evidence for a claim should match its strangeness: the Sagan standard in mathematical spirit.`,
        },
        {
          kind: "md",
          md: md`### 3. The Sagan standard

**Statement to memorise:** extraordinary claims require extraordinary evidence.

- **Origin:** popularised by the astronomer **Carl Sagan** in the television series *Cosmos* (1980). The sociologist Marcello Truzzi had written "an extraordinary claim requires extraordinary proof" in 1978, and the idea goes back to Laplace (the weight of evidence should match the strangeness of the claim) and David Hume's essay on miracles (1748).
- **Why it holds:** it is Bayes' theorem in words. A claim with a low **prior** probability needs evidence with a high **likelihood ratio** (much more likely if the claim is true than if it is false) to become probable.`,
        },
        { kind: "equation", formula: "pl08-bayes-odds" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **solid**, as it follows from probability theory. The judgement is in what counts as "extraordinary", which depends on how well the claim fits established knowledge.
- **Limits:** it can protect existing errors if the prior is set by prejudice (continental drift looked extraordinary in 1912). Keep the door open: extraordinary evidence can and does arrive.
- **Example:** a vendor claims a 30% yield gain from a coating, when typical soiling losses that a coating could address are a fraction of that. Their single in-house report is weak evidence; see the worked example.
- **Say it well:** "That would be a huge result, so I'd want to see it measured independently before we plan on it."`,
        },
        {
          kind: "explain",
          prompt: "Why does a vendor's own test report barely move a claim you start at 1%, while two independent tests can move it a lot?",
          answer: "Evidence moves you only by its likelihood ratio: how much more likely it is if the claim is true than if it is false. Vendors produce favourable reports for weak products too, so the ratio is small and the 1% becomes only about 5%. Independent tests are hard to obtain if the claim is false, so their ratios are large, and independent ratios multiply: two tests of 10 each move the odds a hundredfold. Extraordinary evidence means evidence that is very unlikely unless the claim is true.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Alberto Brandolini, and what was the Twitter study?",
          md: md`**Alberto Brandolini** is an Italian software developer and consultant, known in the software world for a workshop method called EventStorming. In January 2013 he posted his "bullshit asymmetry principle" on **Twitter**, the short-message social network founded in 2006 (renamed X in 2023), and it spread widely. He was not reporting research; he was naming something everyone had felt. The research came later: in 2018 **Soroush Vosoughi, Deb Roy and Sinan Aral** at the Massachusetts Institute of Technology (MIT) published in *Science* an analysis of about 126,000 rumour cascades on Twitter between 2006 and 2017. False stories reached more people, faster, than true ones, mostly because people, not automated accounts, shared the novel and surprising ones.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the MMR scare?",
          md: md`**MMR** is the combined childhood vaccine against measles, mumps and rubella. In 1998 a British doctor, **Andrew Wakefield**, and colleagues published a paper in *The Lancet* describing twelve children and suggesting a link between the vaccine and autism. The media coverage was huge, and vaccination rates in Britain fell; measles cases later rose. An investigative journalist, Brian Deer, found undisclosed financial conflicts and misreported data. *The Lancet* retracted the paper in 2010, and the same year Wakefield was struck off the UK medical register. Large studies of millions of children have found no link between MMR and autism. Yet the claim still circulates, which is Brandolini's law in its most costly form.`,
        },
        {
          kind: "md",
          md: md`### 4. Brandolini's law (the bullshit asymmetry principle)

**Statement to memorise:** the energy needed to refute nonsense is an order of magnitude bigger than the energy needed to produce it.

- **Origin:** **Alberto Brandolini**, an Italian software developer and consultant, in a January 2013 post on Twitter. He framed it as an observation, not a measurement.
- **Why it holds:** a false claim can be made in one sentence; a refutation needs evidence, context and explanation, and must then reach the same audience. Novel, emotional claims also spread faster: Vosoughi, Roy and Aral (*Science*, 2018) found that false news on Twitter spread farther and faster than true news.
- **Evidence strength:** the "order of magnitude" is a **rule of thumb**, not a measured ratio; the direction is well supported. A classic case: Andrew Wakefield's 1998 paper linking the MMR vaccine to autism was retracted by *The Lancet* in 2010, yet the claim still circulates after years of costly refutation.
- **Limits:** it is a reason to choose your battles, not to give up on correction. Prebunking (warning people about a technique before they meet it) and short, clear corrections help.
- **Example:** in a ministry WhatsApp group, someone forwards "solar panels raise the temperature of the whole city". Writing a full rebuttal costs you an hour. A one-line reply with one reputable source, or a word in person, is usually the better trade.
- **Say it well:** "I could spend the evening refuting this, but the short version is: there's no good evidence for it, and here's one source."`,
        },
        {
          kind: "explain",
          prompt: "Why does refuting a false claim cost so much more effort than making it?",
          answer: "A false claim can be one vivid sentence with no evidence. A refutation must find the evidence, explain the context, show why the claim seemed plausible, and then reach the same people, who have already heard the more exciting version. Surprising false claims also travel faster than corrections. So the cost is lopsided, and you have to choose which claims are worth correcting.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Theodore Sturgeon?",
          md: md`**Theodore Sturgeon** (1918 to 1985) was an American science-fiction writer, author of the novel *More Than Human* (1953) and of episodes of the original *Star Trek* television series. In the 1940s and 1950s, science fiction was published mostly in cheap "pulp" magazines, and literary critics looked down on the whole genre as rubbish. Sturgeon's reply was that most of everything is rubbish: most novels, most films, most poetry. The question is not the average but the best. He published the line, which he called his "revelation", in his column in *Venture Science Fiction* in March 1958.`,
        },
        {
          kind: "md",
          md: md`### 5. Sturgeon's law

**Statement to memorise:** ninety percent of everything is crud.

- **Origin:** the American science-fiction writer **Theodore Sturgeon**, answering critics who said most science fiction was rubbish: most of every genre, he replied, is. It appeared in print in *Venture Science Fiction* (March 1958); he had said it in talks earlier in the 1950s (the exact first occasion is uncertain).
- **Why it holds:** quality in most fields follows a skewed distribution: a few excellent works, a long tail of ordinary ones. Judging a field by a random sample therefore judges it by its average, which is always unimpressive.
- **Evidence strength:** **not a measured law**; the 90% is rhetorical. The skewed distribution of quality and impact is well supported in many fields (citations, sales, startup returns), which links to Pareto and power laws (pl05).
- **Limits:** it is not permission to be cynical about everything, and it does not tell you which 10% is good.
- **Example:** most vendor pitch decks you see, most research papers in a crowded field and most proposals in a hackathon are mediocre. That says nothing about the best ones. When you evaluate renewable-energy consultants, sample their best reference projects, not their brochure.
- **Say it well:** "Most of what's out there is average, that's true of every field; the question is what the best people are doing."`,
        },
        {
          kind: "md",
          md: md`### The five at a glance

| Rule | Use it to decide | One-line form | Origin |
|---|---|---|---|
| Occam's razor | Which explanation to check first | Fewer assumptions, other things equal | Ockham, 14th century (wording later) |
| Hitchens's razor | Who has to prove it | No evidence, no obligation | Hitchens, 2003 and 2007 |
| Sagan standard | How much proof a claim needs | Extraordinary claim, extraordinary evidence | Sagan, *Cosmos*, 1980 (Truzzi 1978, Laplace, Hume) |
| Brandolini's law | Whether a rebuttal is worth it | Refuting costs about 10x producing | Brandolini, 2013 |
| Sturgeon's law | How to judge a field | Judge by the best, not the average | Sturgeon, print 1958 |`,
        },
        {
          kind: "matrix",
          title: "Should you rebut it? (Brandolini meets Hitchens)",
          xAxis: ["Low harm if believed", "High harm if believed"],
          yAxis: ["Small reach", "Wide reach"],
          cells: [
            { label: "A short correction with one source", detail: "Many people will see it, but little damage; one clear line, then move on." },
            { label: "Correct properly", detail: "Health, safety, public money: worth the effort; use a short, sourced correction and involve the right authority." },
            { label: "Ignore", detail: "Few people, little harm: the burden of proof is theirs and the cost of a rebuttal is yours." },
            { label: "A quiet word", detail: "Few people but real harm (a relative about to stop medication): talk privately and kindly." },
          ],
          caption: "Top row: claims many people will see. Right column: claims that cause real harm if believed.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Bayes behind the Sagan standard",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "How much should one vendor report move you?",
          given: md`A vendor claims a coating raises annual yield by 30% at desert sites. From what you know of soiling losses and earlier coatings, you judge the prior probability that the claim is true (for your conditions) at 1%. The vendor shows one in-house test report. You judge such a report to be 5 times more likely to exist if the claim is true than if it is false (vendors produce favourable reports for weak products too): likelihood ratio 5.`,
          steps: [
            { md: md`**Prior odds:** $1\% \Rightarrow 1:99 \approx 0.0101$.` },
            { md: md`**Posterior odds:** $0.0101 \times 5 = 0.0505$.` },
            { md: md`**Back to a probability:** $p = \dfrac{0.0505}{1 + 0.0505} \approx 0.048$, about **4.8%**.` },
            { md: md`**What would it take to reach 50%?** Posterior odds of 1 need a likelihood ratio of $1 / 0.0101 = 99$. That is roughly an independent, pre-registered field trial, not a brochure.` },
          ],
          result: md`One in-house report moves an extraordinary claim from 1% to about 5%: it is still very probably false. The Sagan standard is not stubbornness; it is the arithmetic of a low prior. Independent tests multiply: two independent results with likelihood ratio 10 each give a combined factor of 100.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: an independent test",
          given: md`Same claim, but you set the prior at 2%, and an independent laboratory test is available with a likelihood ratio of 20.`,
          steps: [
            { md: md`Prior odds $= 0.02 / 0.98$.` },
            { md: md`= **0.0204**.`, hidden: true, check: { prompt: "Prior odds", answer: 0.0204, tolerance: { abs: 0.0005 } } },
            { md: md`Posterior odds $= 0.0204 \times 20$.` },
            { md: md`= **0.408**.`, hidden: true, check: { prompt: "Posterior odds", answer: 0.408, tolerance: { abs: 0.005 } } },
            { md: md`Posterior probability $= 0.408 / 1.408$.` },
            { md: md`= **0.29**, about 29%.`, hidden: true, check: { prompt: "Posterior probability (fraction)", answer: 0.29, tolerance: { abs: 0.005 } } },
          ],
          result: md`Strong, independent evidence raises the claim from 2% to about 29%: now worth a small pilot of your own, still not worth a national specification.`,
        },
        {
          kind: "md",
          md: md`### Drill: which rule fits?

Say aloud the rule and your one-line reply.

| Situation | Rule | Your line |
|---|---|---|
| "The project is late because the contractor is secretly sabotaging us." | Occam (and Hanlon) | "Before we go there, let's check the material deliveries and the staffing." |
| "Prove to me that this supplement doesn't cure diabetes." | Hitchens | "The person selling it has to show it works; I don't have to show it doesn't." |
| "A startup says its device makes water from desert air at almost no energy cost." | Sagan | "That would break what we know about the energy needed to condense water; I'd need an independent test." |
| A viral video with ten false claims about the grid. | Brandolini | Correct the one that matters most, briefly, with a source. |
| "Most hackathon projects are useless, so hackathons are a waste." | Sturgeon | "Most of everything is average; the question is what the best teams produced." |`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using the razors without cutting people",
      blocks: [
        {
          kind: "md",
          md: md`### In practice

- **In evaluation committees:** Hitchens's razor is already the procurement rule: unsupported claims do not score. Say it as process, not suspicion: "The scoring only counts what is evidenced in the submission."
- **In fault-finding:** Occam's razor sets the order of checks: common causes first, exotic ones later.
- **With investors and startups:** the Sagan standard is your filter for "10x" claims. Ask for independent or customer data.
- **On social media and WhatsApp:** Brandolini's law means you choose a few corrections that matter and keep them short.
- **When judging a field:** Sturgeon's law stops you from dismissing, say, a whole research area because of a few weak papers.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"The simplest explanation is always right."** That misstates Occam. The razor only breaks ties between explanations that fit the evidence equally.
- **Quoting the wrong Latin to Ockham.** "Entities must not be multiplied" is later wording; say "the principle named after William of Ockham".
- **Using Hitchens's razor on faith in a family setting.** It was coined in debates about religion; at home it reads as an attack. Keep it for factual and commercial claims.
- **Treating the Sagan standard as a licence to ignore evidence.** If the extraordinary evidence arrives, update.
- **Quoting Brandolini's "order of magnitude" as a measured fact.** It is a rule of thumb.`,
        },
        {
          kind: "checklist",
          title: "Before you accept a surprising claim",
          items: [
            "Is there a simpler explanation that fits the evidence equally well?",
            "Has the claimant provided evidence, or are they asking you to disprove it?",
            "How surprising is it given what is well established (your prior)?",
            "How much more likely is this evidence if the claim is true than if it is false?",
            "Is the evidence independent of the person who benefits from the claim?",
            "Is a rebuttal worth your time, given reach and harm?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl08-l03-p1",
            type: "short",
            prompt: md`A startup founder pitches you at a networking event: "Our AI software increases any solar plant's output by 25%, guaranteed." Write your spoken reply (4 to 6 sentences) that stays friendly, uses the Sagan standard and Hitchens's razor without naming them in a pretentious way, asks for the specific evidence that would convince you, and proposes a fair next step.`,
            rubric: [
              "Friendly and curious tone; no mockery and no lecture.",
              "Signals that 25% is a very large claim relative to typical losses software could recover (the Sagan standard in plain words).",
              "Places the burden of evidence on the founder (Hitchens's razor in plain words).",
              "Asks for specific, independent evidence: plant data before and after, a control, an independent party, the size and duration.",
              "Proposes a fair next step, such as a small controlled pilot with a success criterion agreed in advance.",
            ],
            modelAnswer: md`"That would be a remarkable result, so I'm curious. Most of the losses software can touch on a well-run plant are a few percent, so 25% would need very strong evidence. Do you have data from a plant before and after, compared against blocks that didn't use the software, ideally checked by someone independent of you? If you can share that, I'd be glad to look. And if the numbers hold up, a small pilot on one section with the success threshold agreed in writing beforehand would be the fair way to test it here."`,
            explanation: md`It keeps the door open, explains why the claim needs strong evidence, puts the burden on the claimant, specifies what good evidence looks like and offers a falsifiable pilot.`,
            concepts: ["pl08.sagan-standard", "pl08.hitchens-razor"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl08-r8", "pl08-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl08-l03-q1",
      type: "mcq",
      prompt: "Which is the most accurate statement of Occam's razor?",
      options: [
        "The simplest explanation is always true.",
        "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions.",
        "Nature is fundamentally simple.",
        "Never attribute to malice what can be explained by incompetence.",
      ],
      answer: 1,
      explanation: md`The razor is a tie-breaker between explanations of equal fit. The last option is Hanlon's razor.`,
      concepts: ["pl08.occams-razor"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl08-l03-q2",
      type: "mcq",
      prompt: "Where does the wording 'entities must not be multiplied beyond necessity' come from?",
      options: [
        "Word for word from William of Ockham's writings",
        "It is later wording, usually traced to John Punch (1639), not found in Ockham's surviving works",
        "Isaac Newton's Principia",
        "Carl Sagan's Cosmos",
      ],
      answer: 1,
      explanation: md`Ockham wrote variants such as "plurality should never be posited without necessity". The famous wording came later.`,
      concepts: ["pl08.occams-razor"],
      difficulty: 2,
    },
    {
      id: "pl08-l03-q3",
      type: "numeric",
      prompt: md`Prior probability 5%, likelihood ratio of the evidence 10. What is the posterior probability, as a percentage? (one decimal)`,
      answer: 34.5,
      tolerance: { abs: 0.3 },
      unit: "%",
      explanation: md`Prior odds $= 0.05/0.95 = 0.0526$. Posterior odds $= 0.526$. Probability $= 0.526/1.526 = 0.345$, about 34.5%.`,
      concepts: ["pl08.sagan-standard"],
      difficulty: 2,
    },
    {
      id: "pl08-l03-q4",
      type: "decision",
      prompt: md`In a large family WhatsApp group, someone forwards a long video with several false claims about electricity prices. It is mostly harmless but widely seen. What do you do?`,
      options: [
        { text: "Write a detailed point-by-point rebuttal.", score: 0.3, feedback: "Brandolini's law: it costs you an evening and few will read it." },
        { text: "Reply once, briefly and kindly, correcting the main point with one reputable source, then move on.", score: 1, feedback: "Wide reach but low harm: a short sourced correction is the best trade." },
        { text: "Call the sender out publicly for spreading lies.", score: 0, feedback: "Public shaming in a family group damages the relationship and hardens the belief." },
      ],
      explanation: md`Choose battles by reach and harm, and keep corrections short and sourced.`,
      concepts: ["pl08.brandolini"],
      difficulty: 1,
    },
    {
      id: "pl08-l03-q5",
      type: "multi",
      prompt: "Which attributions are correct? (Select all that apply.)",
      options: [
        "'Extraordinary claims require extraordinary evidence': popularised by Carl Sagan in Cosmos (1980)",
        "Brandolini's law: Alberto Brandolini, 2013",
        "Sturgeon's law: Theodore Sturgeon, a science-fiction writer",
        "Hitchens's razor: first stated by Aristotle",
        "Occam's razor: named after a 14th-century English Franciscan",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Hitchens's razor is named after Christopher Hitchens (2003, 2007), although the burden-of-proof principle it restates is old.`,
      concepts: ["pl08.sagan-standard", "pl08.brandolini", "pl08.sturgeon", "pl08.hitchens-razor", "pl08.occams-razor"],
      difficulty: 1,
    },
    {
      id: "pl08-l03-q6",
      type: "mcq",
      prompt: "A colleague says: 'I read five research papers on demand response and they were all weak, so the whole field is useless.' Which idea best answers this?",
      options: ["Hitchens's razor", "Sturgeon's law", "The Sagan standard", "Occam's razor"],
      answer: 1,
      explanation: md`Most of every field is mediocre; judge it by its best work, not a random sample.`,
      concepts: ["pl08.sturgeon"],
      difficulty: 1,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl08-l03-f1", front: "Occam's razor (accurate form)", back: "Among explanations that fit the evidence equally well, prefer the one with fewer assumptions.", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f2", front: "Ockham's own wording", back: "Numquam ponenda est pluralitas sine necessitate: plurality should never be posited without necessity. William of Ockham, c. 1287 to 1347.", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f3", front: "Why simpler models predict better", back: "Each assumption can be false; extra parameters fit noise (overfitting) and then predict badly.", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f4", front: "Hitchens's razor", back: "What can be asserted without evidence can be dismissed without evidence (Christopher Hitchens, 2003; God Is Not Great, 2007).", concepts: ["pl08.hitchens-razor"] },
    { id: "pl08-l03-f5", front: "Who made 'extraordinary claims require extraordinary evidence' famous, and where?", back: "The astronomer Carl Sagan, in the television series Cosmos (1980).", concepts: ["pl08.sagan-standard"] },
    { id: "pl08-l03-f6", front: "Bayes in odds form", back: md`Posterior odds $=$ prior odds $\times$ likelihood ratio.`, concepts: ["pl08.sagan-standard"] },
    { id: "pl08-l03-f7", front: "1% prior: what likelihood ratio gets you to 50%?", back: "About 99 (prior odds 1:99).", concepts: ["pl08.sagan-standard"] },
    { id: "pl08-l03-f8", front: "Brandolini's law", back: "The energy needed to refute nonsense is an order of magnitude bigger than to produce it (Alberto Brandolini, 2013).", concepts: ["pl08.brandolini"] },
    { id: "pl08-l03-f9", front: "Sturgeon's law", back: "Ninety percent of everything is crud (Theodore Sturgeon, science-fiction writer; in print 1958).", concepts: ["pl08.sturgeon"] },
    { id: "pl08-l03-f10", front: "Hanlon's razor", back: "Never attribute to malice what is adequately explained by stupidity; a cousin of Occam, usually credited to Robert J. Hanlon (1980).", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f11", front: "Sturgeon's law: how should you judge a field?", back: "By its best work, not by a random sample, which only shows you the mediocre average.", concepts: ["pl08.sturgeon"] },
    { id: "pl08-l03-f12", front: "When does Occam's razor give the wrong answer?", back: "When the simpler explanation does not fit the evidence as well; the razor only breaks ties (quantum mechanics beat simpler classical physics).", concepts: ["pl08.occams-razor"] },
    { id: "pl08-l03-f13", front: "Hitchens's razor: when should you act before the claimant proves anything?", back: "In safety matters: a reported gas smell is checked first, evidence asked for later.", concepts: ["pl08.hitchens-razor"] },
    { id: "pl08-l03-f14", front: "In a ministry tender evaluation, what does Hitchens's razor look like?", back: "Unsupported claims in a bid do not score: the bidder must evidence compliance.", concepts: ["pl08.hitchens-razor"] },
  ],
};

export default lesson;
