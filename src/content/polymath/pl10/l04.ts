import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl10-l04",
  title: "Right action under uncertainty: Hume, Kant, utilitarianism, antifragility and Pascal",
  summary:
    "Six ideas for decisions with an ethical edge or an uncertain payoff: Hume's is-ought gap, Kant's categorical imperative, utilitarianism and the trolley problem that sets the two against each other, Taleb's antifragility with the convexity mathematics behind it, and Pascal's wager as an early (and flawed) expected-value argument.",
  minutes: 50,
  takeaway:
    "Every 'should' needs a value as well as a fact; test hard choices against duty (would everyone doing it be acceptable?) and consequences, prefer capped losses with open upside, and distrust tiny chances of huge payoffs.",
  apply:
    "This week, take one decision you are facing at work and write four lines: the facts and the value you are assuming (Hume), whether you would accept everyone doing it (Kant), who gains and loses (consequences), and whether your downside is capped. Note which line changed your view.",
  objectives: [
    "You can state the is-ought gap and catch it in an argument at work.",
    "You can state two formulations of the categorical imperative and the core claim of utilitarianism, and say how each answers the trolley and footbridge cases.",
    "You can explain antifragility through convexity and compute a simple case where variability raises the expected payoff.",
    "You can lay out Pascal's wager as a payoff matrix and give two standard objections.",
  ],
  concepts: [
    { id: "pl10.is-ought", name: "Is-ought gap (Hume's law)", description: "Hume (Treatise, 1739 to 1740, Book III): no set of purely factual premises (what is) yields a conclusion about what ought to be done without at least one value premise.", competency: "pl-philosophy", related: ["pl10.categorical-imperative", "pl10.utilitarianism"] },
    { id: "pl10.categorical-imperative", name: "Categorical imperative", description: "Kant (Groundwork, 1785): act only on a maxim you could will to be a universal law; treat humanity, in yourself and others, never merely as a means but always also as an end.", competency: "pl-philosophy", related: ["pl10.utilitarianism", "pl10.trolley-problem"] },
    { id: "pl10.utilitarianism", name: "Utilitarianism", description: "Bentham (1789) and Mill (1861): the right action is the one that produces the greatest total well-being, counting everyone affected equally.", competency: "pl-philosophy", related: ["pl10.categorical-imperative", "pl10.trolley-problem"] },
    { id: "pl10.trolley-problem", name: "Trolley problem", description: "Philippa Foot (1967), named and extended by Judith Jarvis Thomson (1976, 1985): diverting a runaway trolley to kill one instead of five seems permissible to most people; pushing a man off a footbridge to stop it does not, though the numbers are the same.", competency: "pl-philosophy", related: ["pl10.utilitarianism", "pl10.categorical-imperative"] },
    { id: "pl10.antifragility", name: "Antifragility", description: "Taleb (Antifragile, 2012): some things gain from volatility, stress and disorder, beyond being merely robust. Mathematically, a convex response to variation: by Jensen's inequality, variability raises its average.", competency: "pl-philosophy", related: ["pl10.pascals-wager", "pl10.obstacle-is-the-way"] },
    { id: "pl10.pascals-wager", name: "Pascal's wager", description: "Pascal (Pensées, published 1670): if belief costs little and its possible reward is infinite, belief maximises expected value. An early decision-theory argument, with strong objections (many gods, infinite values).", competency: "pl-philosophy", related: ["pl10.antifragility"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Facts, duties, consequences and payoffs",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Public money, safety and other people's trust run through your decisions: whether to report a near-miss that delays a milestone, how to rank projects in a budget, how a startup should treat early customers' data. Two traditions (duties and consequences) give you a vocabulary for these choices that senior people and investors recognise. Antifragility and expected value tell you how to decide when the payoff is uncertain. And Hume will stop you, and others, from sliding from a fact to a conclusion without saying what you value.`,
        },
        {
          kind: "timeline",
          title: "From Pascal to the Moral Machine",
          events: [
            { year: 1654, label: "Pascal and Fermat found probability theory", detail: "Letters about how to split the stakes of an unfinished game" },
            { year: 1670, label: "Pascal's Pensées published", detail: "Eight years after his death; the wager is one fragment" },
            { year: 1739, label: "Hume's Treatise of Human Nature", detail: "Where the is-ought passage appears" },
            { year: 1785, label: "Kant's Groundwork", detail: "The categorical imperative" },
            { year: 1789, label: "Bentham's Introduction published; French Revolution", detail: "Same year: an age of reform and upheaval" },
            { year: 1861, label: "Mill's Utilitarianism", detail: "In a magazine; as a book in 1863" },
            { year: 1967, label: "Philippa Foot describes the trolley case" },
            { year: 1985, label: "Judith Jarvis Thomson's footbridge variant" },
            { year: 2012, label: "Taleb's Antifragile" },
            { year: 2018, label: "Moral Machine results in Nature" },
          ],
          caption: "The two great families of modern ethics (duties and consequences) were both set out within about eighty years, in the Enlightenment and the Industrial Revolution.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Enlightenment, and where do Hume and Kant fit?",
          md: md`The **Enlightenment** was a movement of European thinkers, roughly from the late seventeenth century to about 1800, who argued that reason, evidence and free debate, rather than tradition or church authority alone, should guide knowledge, government and morals. It followed the Scientific Revolution (Newton's physics, 1687) and the exhausting religious wars of the previous century, and it fed into the American (1776) and French (1789) revolutions. **David Hume** (met in the previous lesson) was its great sceptic in Scotland, asking what reason can and cannot prove. **Immanuel Kant** (1724 to 1804) was a professor in Königsberg, a Baltic port in the kingdom of **Prussia** (today Kaliningrad in Russia), who never travelled far from home. Kant said Hume woke him from his "dogmatic slumber", and he spent his life trying to show that reason itself, not custom or feeling, could ground knowledge and morality.`,
        },
        {
          kind: "md",
          md: md`### 1. The is-ought gap

**Memorise:** "You cannot get an ought from an is alone: every 'we should' needs a value as well as a fact."

**Origin:** **David Hume**, *A Treatise of Human Nature* (1739 to 1740), Book III, Part I, Section I. He notices that writers move imperceptibly from "is" and "is not" to "ought" and "ought not", and says this new relation needs an explanation that is never given. Later called "Hume's law" or "Hume's guillotine" (the second name was popularised by Max Black in 1964). Not the same as G. E. Moore's "naturalistic fallacy" (1903), though related.

**Why it holds:** logic cannot put into a conclusion what is not in the premises. "This plant is cheaper" yields "we should build it" only with the value premise "we should choose the cheapest option".

**Evidence:** *widely accepted as a logical point;* its scope is debated. John Searle (1964) argued you can derive an ought from institutional facts such as promising ("he promised" seems to imply "he ought to"); many philosophers reply that the institution smuggles the value in.

**Limits:** it does not say facts are irrelevant to ethics; facts are essential, they are just not sufficient.

**Example:** "Kuwait has some of the highest solar irradiance in the world, so we should build more PV." Missing premise: that cost, security or emissions goals favour it.

**Say it well:** "I agree with the facts; I think the disagreement is about what we are optimising for, so let us say that out loud."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Moore, Black and Searle?",
          md: md`Three twentieth-century philosophers who kept Hume's point alive. **G. E. Moore** (1873 to 1958) taught at Cambridge in England; in *Principia Ethica* (1903) he argued that "good" cannot be defined by any natural property such as pleasure, which he called the **naturalistic fallacy**. **Max Black** (1909 to 1988) was a philosopher of language, born in Baku and working mainly at Cornell University in the United States, who gave the gap its nickname, "Hume's guillotine". **John Searle** (1932 to 2025) was an American philosopher at Berkeley, better known to the public for his "Chinese room" argument about artificial intelligence; in 1964 he tried to derive an "ought" from the fact of a promise. You need the names only to recognise them when someone quotes them; the argument is what matters.`,
        },
        {
          kind: "md",
          md: md`### 2. Kant's categorical imperative

**Memorise:** "Act only on a rule you could will everyone to follow, and never treat a person merely as a tool."

**Origin:** **Immanuel Kant** (1724 to 1804), *Groundwork of the Metaphysics of Morals* (1785). A **hypothetical** imperative says "if you want X, do Y"; a **categorical** one binds regardless of what you want. Two of his formulations: the **formula of universal law** (act only according to that maxim through which you can at the same time will that it become a universal law) and the **formula of humanity** (treat humanity, whether in your own person or another's, always at the same time as an end, never merely as a means).

**Why it holds:** morality, for Kant, must be the same for every rational being, so a permissible rule must survive being universalised. His example: a lying promise to borrow money fails, because if everyone made lying promises, no one would believe a promise and the maxim would defeat itself.

**Evidence:** *a philosophical theory, not an empirical claim;* one of the three main families of modern ethics (with consequentialism and virtue ethics). The ideas of dignity and consent in modern human-rights and research ethics owe much to it.

**Limits:** rigidity. In a 1797 essay replying to Benjamin Constant, Kant held that you may not lie even to a murderer asking where your friend is hiding; most readers find that wrong. Duties can also conflict, and the theory gives little help ranking them.

**Example:** quietly reusing a startup customer's data for another product treats them merely as a means unless they have agreed.

**Say it well:** "Would we be comfortable if every contractor did what we are about to do? If not, we probably should not do it either."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Benjamin Constant, and why did he argue with Kant?",
          md: md`**Benjamin Constant** (1767 to 1830) was a Swiss-born French writer and liberal politician who lived through the **French Revolution** (1789) and its violent aftermath, the Terror of 1793 to 1794, when revolutionary tribunals sent thousands to the guillotine and people really did hide friends from those hunting them. In a 1797 pamphlet he argued that a duty to tell the truth cannot be absolute: we owe the truth only to those who have a right to it, and a would-be murderer does not. Kant replied the same year in a short essay defending the duty never to lie. The exchange matters because it is the classic test case for whether Kant's ethics is too rigid for the real world.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Bentham and Mill, and what was their Britain?",
          md: md`**Jeremy Bentham** (1748 to 1832) was a London lawyer turned reformer, writing as Britain entered the **Industrial Revolution**: factories, fast-growing cities, child labour, harsh laws (theft could be punished by hanging) and a Parliament elected by very few men. He wanted a single, measurable test for every law: does it increase total happiness? He campaigned on prisons, law and the vote. **John Stuart Mill** (1806 to 1873) was the son of Bentham's close ally James Mill, educated intensively from early childhood to carry the cause on. He worked for the East India Company, sat in Parliament, and argued for women's right to vote and for freedom of speech (*On Liberty*, 1859). For both, utilitarianism was a reforming tool for public policy, which is why it still shapes cost-benefit analysis. **Francis Hutcheson** (1694 to 1746), an Irish-born professor in Glasgow, had used the "greatest happiness" phrase earlier.`,
        },
        {
          kind: "md",
          md: md`### 3. Utilitarianism

**Memorise:** "The right action is the one that produces the most total well-being, with everyone counting equally."

**Origin:** **Jeremy Bentham**, *An Introduction to the Principles of Morals and Legislation* (printed 1780, published 1789), and **John Stuart Mill**, *Utilitarianism* (1861 in *Fraser's Magazine*, book 1863). The phrase "greatest happiness for the greatest numbers" appears earlier in Francis Hutcheson (1725). Mill distinguished higher from lower pleasures: "It is better to be a human being dissatisfied than a pig satisfied; better to be Socrates dissatisfied than a fool satisfied."

**Why it holds:** if well-being matters and each person's matters equally, then, other things equal, more of it is better than less. It is the logic behind cost-benefit analysis, health economics (cost per quality-adjusted life year) and much public policy.`,
        },
        { kind: "equation", formula: "pl10-utilitarian-sum" },
        {
          kind: "md",
          md: md`**Evidence:** *a theory, with strong practical uptake.* Its weakness shows in edge cases: it can endorse sacrificing an innocent person if the sum comes out higher.

**Limits:** well-being is hard to measure and compare; consequences are uncertain; and pure aggregation ignores rights and fair distribution. Rule utilitarianism (follow the rules whose general acceptance maximises well-being) tries to fix this.

**Example:** choosing between two PV sites by total net benefit to the public is utilitarian reasoning; refusing to place one on land taken from a family without fair process is a rights constraint on it.

**Say it well:** "On the numbers, option B helps more people; the question is whether it does it fairly."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Foot, Thomson, Greene and the Moral Machine team?",
          md: md`**Philippa Foot** (1920 to 2010) was a British philosopher at Oxford, part of a remarkable group of women philosophers there after the Second World War who revived virtue ethics. She invented the runaway-trolley case in 1967 in an article on abortion, to test the old **doctrine of double effect**, which comes from medieval Catholic thought (Thomas Aquinas). **Judith Jarvis Thomson** (1929 to 2020) was an American philosopher at MIT who named the problem and added the footbridge. **Joshua Greene** is an American philosopher and neuroscientist at Harvard who scans brains while people answer such dilemmas. The **Moral Machine** was an online game built at the MIT Media Lab, run by a team led by Edmond Awad, that asked millions of people worldwide to choose whom a self-driving car should spare.`,
        },
        {
          kind: "md",
          md: md`### 4. The trolley problem

**Memorise:** "Most people would switch a runaway trolley to kill one instead of five, but would not push one man off a bridge to do the same."

**Origin:** **Philippa Foot** introduced the case in "The Problem of Abortion and the Doctrine of the Double Effect" (*Oxford Review*, 1967). **Judith Jarvis Thomson** named it "the trolley problem" (1976) and added the **footbridge** variant (1985): pushing a large man off a bridge onto the track would stop the trolley and save five.

**Why it holds (as a puzzle):** the numbers are identical (one dies, five live), yet intuitions flip. Candidate explanations: the doctrine of double effect (harm as a side effect versus harm as a means), the Kantian ban on using a person merely as a means, and the psychological role of personal force.

**Evidence:** *the intuition pattern is robust;* surveys across many countries find large majorities would switch and only minorities would push. Joshua Greene and colleagues (2001) linked the footbridge case to more emotional brain responses in fMRI. The **Moral Machine** experiment (Awad and colleagues, *Nature*, 2018) gathered about 40 million decisions on self-driving-car dilemmas from people in 233 countries and territories and found both shared preferences and cultural differences. Critics argue that artificial dilemmas predict real behaviour poorly.

**Limits:** real decisions rarely have certain outcomes, two options and no time. Use the case to expose which principle you hold, not as a model of reality.

**Example:** a budget cut that saves a large programme by cancelling a small community project feels like the switch; asking one engineer to take the blame for a team's error feels like the footbridge.

**Say it well:** "It is a bit like the trolley problem: the numbers point one way, but it means using one person to save the others, and that is where people get uneasy."`,
        },
        {
          kind: "matrix",
          title: "Two families of ethics on the trolley cases",
          xAxis: ["Switch the track", "Push the man"],
          yAxis: ["Kantian (duties, persons as ends)", "Utilitarian (total well-being)"],
          cells: [
            { label: "Utilitarian: switch", detail: "Five lives saved for one: permissible, indeed required." },
            { label: "Utilitarian: push", detail: "Same numbers: also required, which most people find hard to accept." },
            { label: "Kantian: contested", detail: "The one dies as a side effect, not as a means; many Kantians allow it, some do not." },
            { label: "Kantian: forbidden", detail: "Using a person's body merely as a means to save others." },
          ],
          caption: "Top row: utilitarian answers. Bottom row: Kantian answers. The footbridge (right column) is where the two families split.",
        },
        {
          kind: "explain",
          prompt: "In both the switch and the footbridge cases one person dies and five live. Why do most people accept switching but reject pushing, and which ethical family does that intuition favour?",
          answer: "In the switch case the one person dies as a side effect of redirecting a threat; in the footbridge case his body is the tool that stops the trolley, so he is used merely as a means. Kant's formula of humanity and the doctrine of double effect both forbid using a person that way, which matches most people's intuitions. Pure utilitarianism counts only outcomes, so it must treat both cases the same and require pushing. The flip shows that most people are not pure outcome-counters.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Nassim Taleb?",
          md: md`**Nassim Nicholas Taleb** (born 1960) is a Lebanese-born American writer and former options trader. He grew up in a Greek Orthodox family in Amioun in northern Lebanon, and has said the **Lebanese civil war** (1975 to 1990), which shattered a country that had seemed stable for decades, shaped his view that calm systems can hide huge risks. He spent about two decades trading **options**, contracts whose payoffs are sharply curved, which is where his interest in convexity comes from. *The Black Swan* (2007), about rare, high-impact events, became famous when the **2008 financial crisis** followed soon after. He is an essayist rather than a conventional academic and is known for combative public arguments, so his books mix rigorous mathematics with strong opinion. **Jensen's inequality**, which he relies on, is a theorem published in 1906 by the Danish mathematician Johan Jensen.`,
        },
        {
          kind: "md",
          md: md`### 5. Antifragility

**Memorise:** "Fragile things break under stress, robust things resist it, and antifragile things get better from it."

**Origin:** **Nassim Nicholas Taleb**, *Antifragile: Things That Gain from Disorder* (2012), following *The Black Swan* (2007). He coined the word because there was no common term for the opposite of fragile.

**Why it holds:** the mechanism is **convexity**. If an outcome responds to shocks along a curve that bends upward (small downside, large upside), variation raises the average outcome. That is **Jensen's inequality**:`,
        },
        { kind: "equation", formula: "pl10-jensen" },
        {
          kind: "md",
          md: md`Examples of convex exposure: an option or a small paid pilot (lose a little, possibly gain a lot); muscles and bones that adapt to load; a portfolio of many small experiments. Concave exposure (fragile): a highly leveraged project, a single supplier, a schedule with no float, where shocks hurt more than calm helps.

**Evidence:** *the mathematics is solid; the applications vary.* Jensen's inequality is a theorem. Biological examples such as training adaptation are well established; others Taleb cites (hormesis at low doses of toxins, for instance) are contested in detail. The word also gets used loosely for "resilient", which is not the same thing.

**Limits:** antifragility has a range: muscles gain from load, not from a crushed leg. And you need to survive the shock to benefit from it, which is why Taleb pairs it with a **barbell strategy**: keep most of your exposure very safe and a small part in high-upside bets, avoiding the fragile middle.

**Example:** a ministry programme that runs several small, fast pilots and scales the winners gains from surprises; one giant, rigid project with liquidated damages and a single technology loses from them.

**Say it well:** "I would rather run three small pilots than one big bet: if we are wrong we lose a little, if we are right we learn which one to scale."`,
        },
        {
          kind: "explain",
          prompt: "Why does a convex payoff (small capped loss, large possible gain) mean that variability and surprises raise your average result, and why does the opposite hold for a project with heavy penalties and no float?",
          answer: "With a curve that bends upward, a shock in the good direction gains more than an equal shock in the bad direction loses, so averaging over many shocks lands above the result of the average shock: that is Jensen's inequality. A small pilot is like this, because the loss is capped at its cost while success can be large. A project with liquidated damages and no float has a curve that bends downward: good surprises help a little, bad ones hurt a lot, so variability lowers its average. The shape of the payoff, not the amount of uncertainty, decides whether you should welcome volatility.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Blaise Pascal, and what was his France?",
          md: md`**Blaise Pascal** (1623 to 1662) was a French child prodigy in mathematics who, as a teenager, built one of the first mechanical calculators to help his father, a tax official. He lived in the age of Descartes and of the **Scientific Revolution**, when Catholic France was still marked by its own wars of religion and was becoming Europe's strongest monarchy under Louis XIV. In 1654 an exchange of letters with the mathematician **Pierre de Fermat** about gambling problems founded probability theory. Later that year, after an intense religious experience, Pascal turned to defending Christianity and joined the circle of **Port-Royal**, a strict Catholic reform movement (Jansenism) that was in conflict with the Jesuits and the crown. He died at 39, leaving notes for a defence of the faith; friends published them as the *Pensées* (Thoughts). The wager is one of those unfinished notes.`,
        },
        {
          kind: "md",
          md: md`### 6. Pascal's wager (briefly)

**Memorise:** "If belief costs little and the possible reward is infinite, Pascal argued, it is rational to wager on God."

**Origin:** **Blaise Pascal** (1623 to 1662), mathematician and one of the founders of probability theory (with Fermat, 1654). The wager is a fragment of his *Pensées*, published after his death in 1670.

**Why it holds (as Pascal framed it):** an expected-value comparison. If the probability $p$ that God exists is any positive number and the reward is infinite, the expected value of belief is infinite while its cost is finite.`,
        },
        { kind: "equation", formula: "pl10-expected-utility" },
        {
          kind: "matrix",
          title: "Pascal's wager as a payoff matrix",
          xAxis: ["God does not exist", "God exists"],
          yAxis: ["Do not believe", "Believe"],
          cells: [
            { label: "Small finite cost", detail: "You gave up some pleasures or time." },
            { label: "Infinite gain", detail: "Pascal's case for wagering." },
            { label: "Small finite gain", detail: "You kept those pleasures." },
            { label: "Infinite loss (or loss of infinite gain)", detail: "The outcome Pascal says to avoid." },
          ],
          caption: "Top row: believe. Bottom row: do not believe. With any positive probability on the right column, the infinite cells dominate the comparison.",
        },
        {
          kind: "md",
          md: md`**Evidence:** *a valid argument from its premises, with strong objections to the premises.* (1) The **many gods objection**: the same logic applies to every possible deity with a reward, so the matrix has more than two columns. (2) **Belief is not chosen** at will (Pascal's own answer: act as believers do and belief may follow). (3) **Infinite values break decision theory**: any tiny probability times infinity dominates everything; Nick Bostrom's "Pascal's mugging" (2009) shows how this lets anyone exploit you with a fantastic enough promise.

**Limits:** for real decisions, never let a tiny probability of an enormous claimed payoff override everything else, especially when someone else is making the claim.

**Example:** a vendor says "a small probability of a huge saving" justifies any price: that is the mugging structure.

**Say it well:** "That sounds like Pascal's wager: a tiny chance of an enormous payoff can justify anything, which is exactly why I would like a real estimate of the chance."

**Nick Bostrom**, mentioned above, is a Swedish philosopher who worked at Oxford University on risks to humanity's future; his "mugging" story is a thought experiment about how infinite or astronomically large promised payoffs can break ordinary decision rules.`,
        },
        {
          kind: "explain",
          prompt: "Pascal's argument is valid if you accept its premises. Why does the many gods objection, or Pascal's mugging, undermine it as a guide to decisions?",
          answer: "The wager works only because there are two columns and one of them carries an infinite payoff that swamps everything else. But the same logic applies to any claimed reward, so there are many columns, each demanding something different, and the infinities cancel or conflict. Worse, any stranger can promise an astronomically large reward with a tiny probability and, by the same arithmetic, demand anything from you. A decision rule that anyone can exploit with a big enough claim is broken, so you need a real estimate of the probability, not just a positive one.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Abu al-Ala al-Ma'arri?",
          md: md`**Abu al-Ala al-Ma'arri** (973 to 1057) was an Arab poet and thinker from Ma'arrat al-Nu'man in northern Syria, blind from early childhood after smallpox. He lived when the Abbasid caliphate was fragmented and Syria was contested between local dynasties, the Fatimids of Egypt and the Byzantines. After a stay in Baghdad he returned home and lived simply and largely in seclusion for decades, while students and visitors came to him. His collection *Luzum ma la yalzam* and his *Risalat al-Ghufran* (Epistle of Forgiveness) are classics of Arabic literature, famous for their pessimism and sharp scepticism about received opinion. That reputation is one reason wager-like verses are attributed to him, and also a reason to check any attribution carefully.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "An Arabic parallel to check",
          md: md`A wager-like verse is attributed in Arabic literature to Abu al-Ala al-Ma'arri (and sometimes to others): the astrologer and the physician both say bodies will not be resurrected; "if what you say is true I lose nothing, and if what I say is true the loss is yours" (قال المنجم والطبيب كلاهما...). The attribution and exact wording vary between sources; confirm them in a reliable edition before quoting.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Four lenses on one decision, and the convexity arithmetic",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A near-miss before a milestone",
          given: md`Illustrative: two days before a planned energisation that the minister's office has announced, a site report describes a near-miss (an unexpected live conductor during cable work; no one hurt). Reporting it formally triggers an investigation that will likely delay energisation by one to two weeks. The contractor's manager suggests "handling it internally".`,
          steps: [
            { md: md`**Hume first: separate is from ought.** Facts: a near-miss happened; reporting will delay; the date is public. The "ought" depends on values you must state: worker safety, honesty to the public, the ministry's reputation.` },
            { md: md`**Kant: universalise and check for using people.** Maxim: "suppress safety reports when a deadline is public." If everyone did this, safety reporting would mean nothing and the next near-miss would become an injury. Workers would be treated merely as means to a ribbon-cutting. Fails both formulations.` },
            { md: md`**Utilitarian: count the consequences honestly.** Cost of reporting: one to two weeks of delay and some embarrassment. Cost of not reporting: an unknown hazard left in place with a small chance of a fatality, plus a large reputational and legal cost if it emerges later. Expected harm is dominated by the low-probability, high-severity tail.` },
            { md: md`**Antifragility: which choice makes the system stronger?** Reporting and investigating turns a stressor into learning (a convex response: small cost now, large reduction in future risk). Hiding it makes the system fragile: the hidden hazard accumulates.` },
            { md: md`**Decide and say it.** All three lenses point the same way. Report, investigate quickly, inform the director today with a revised date, and make it a story about a safety system working.` },
          ],
          result: md`"There was a near-miss on Tuesday; no one was hurt. I have reported it formally, which will move energisation by one to two weeks while we find the cause. I would rather explain a short delay than an injury." When duty, consequences and resilience agree, the decision is easy; the hard part is saying it early.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Convexity in numbers: why variability can help",
          given: md`Illustrative payoff $f(x) = x^2$ (convex). The input $X$ is either 0 or 4 with equal probability. Compare $f(\mathbb{E}[X])$ with $\mathbb{E}[f(X)]$. Then a pilot: cost 1 unit; with probability 0.2 it succeeds and is worth 10 units, otherwise 0.`,
          steps: [
            { md: md`$\mathbb{E}[X] = 0.5\times0 + 0.5\times4 = 2$, so $f(\mathbb{E}[X]) = 2^2$.` },
            { md: md`$= 4$.`, hidden: true, check: { prompt: "f(E[X])", answer: 4, tolerance: { abs: 0 } } },
            { md: md`$\mathbb{E}[f(X)] = 0.5\times0^2 + 0.5\times4^2$.` },
            { md: md`$= 8$: twice as much. Variability helps a convex payoff.`, hidden: true, check: { prompt: "E[f(X)]", answer: 8, tolerance: { abs: 0 } } },
            { md: md`Pilot expected net value: $0.2\times10 - 1$.` },
            { md: md`$= 1$ unit: positive, with the loss capped at 1.`, hidden: true, check: { prompt: "Expected net value of the pilot (units)", answer: 1, unit: "units", tolerance: { abs: 0 } } },
          ],
          result: md`With a convex payoff, uncertainty is your friend: the average of the outcomes beats the outcome of the average. A capped loss with an open upside (the pilot) is convex exposure. Reverse the curve (a fine that grows with the square of the delay) and the same variability hurts you.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "Fragile, robust and antifragile responses to a shock (illustrative)",
          xKey: "shock",
          xLabel: "Size and direction of a shock",
          yLabel: "Change in outcome",
          series: [
            { key: "fragile", label: "Fragile (concave)" },
            { key: "robust", label: "Robust (flat)" },
            { key: "antifragile", label: "Antifragile (convex)" },
          ],
          data: [
            { shock: -3, fragile: -9, robust: 0, antifragile: 4.5 },
            { shock: -2, fragile: -4, robust: 0, antifragile: 2 },
            { shock: -1, fragile: -1, robust: 0, antifragile: 0.5 },
            { shock: 0, fragile: 0, robust: 0, antifragile: 0 },
            { shock: 1, fragile: -1, robust: 0, antifragile: 0.5 },
            { shock: 2, fragile: -4, robust: 0, antifragile: 2 },
            { shock: 3, fragile: -9, robust: 0, antifragile: 4.5 },
          ],
          caption: "Illustrative curves. A fragile system loses from shocks in either direction and loses faster as they grow; an antifragile one gains. Real systems are antifragile only within a range.",
        },
      ],
    },
    {
      layer: "field",
      title: "Making ethical reasoning sound normal",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Lecturing.** Naming Kant in a meeting rarely helps. Ask the question instead: "would we be comfortable if everyone did this?"
- **Utilitarian arithmetic with invented numbers.** A sum of guesses is not an analysis. Say which numbers are estimates.
- **Trolley talk about real people.** Do not frame a colleague's dismissal or a family dispute as a thought experiment in their hearing.
- **Antifragile as a slogan.** It means convex exposure within a range, not "we are tough". Ask what the payoff curve actually looks like.
- **Pascal's mugging in sales pitches.** "Even a 1 % chance of saving millions..." Ask for the evidence for the 1 %.
- **Religious sensitivity.** Pascal's wager is a decision-theory argument; discuss it as such, and do not use it to score points about anyone's faith.`,
        },
        {
          kind: "checklist",
          title: "Four questions for a decision with an ethical edge",
          items: [
            "Facts and values: what is true, and what are we assuming we value? (Hume)",
            "Universal rule: would I accept everyone doing this? Am I using anyone merely as a means? (Kant)",
            "Consequences: who gains and loses, how much, and how sure are we? (utilitarian)",
            "Payoff shape: is my downside capped and my upside open, or the reverse? (antifragility)",
            "If the lenses disagree, say so and say which you are giving priority to and why.",
          ],
        },
        { kind: "scenario", scenario: "pl10-s2" },
        {
          kind: "feynman",
          prompt: "Explain to a friend, in under two minutes, why most people would switch the trolley but not push the man off the footbridge, and what that shows about the difference between Kant and the utilitarians.",
          keyPoints: [
            "Both cases trade one life for five; the numbers are identical.",
            "Utilitarianism counts outcomes only, so it should treat both the same.",
            "Kant forbids using a person merely as a means; pushing uses the man's body as the means, switching does not.",
            "Most people's intuitions track the means versus side-effect distinction (doctrine of double effect).",
            "Foot (1967) and Thomson (1976, 1985) are the sources; real decisions are rarely this clean.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl10-l04-p1",
            type: "short",
            prompt: md`Your startup has early pilot data from a customer (a plant operator). An investor suggests showing the results in your pitch deck "anonymised, nobody will know". The customer has not agreed. Write the reply you would give the investor (about 80 to 120 words), using at least two of the lenses from this lesson without lecturing.`,
            rubric: [
              "Declines to use the data without consent, clearly and politely.",
              "Uses a Kantian test naturally (would we accept everyone doing this; using the customer merely as a means) without jargon or lecturing.",
              "Uses consequences or payoff shape (trust and reputation risk, a small gain against a large downside).",
              "Offers a constructive alternative (ask the customer for permission, a case study, aggregated or illustrative data).",
              "Sounds like a founder talking to an investor: confident, brief, not preachy.",
            ],
            modelAnswer: md`"I understand why, it is our best data. But we have not asked them, and in this market everyone knows everyone, so anonymised is thinner than it sounds. If every startup used pilot data without asking, no operator would give a startup a pilot, and that is our whole sales model. The upside is a slightly better slide; the downside is losing our first reference customer. So the trade is bad. What I can do this week is ask them directly for permission to show the results, perhaps as a short case study they approve. If they say no, I will use illustrative numbers and say so on the slide."`,
            explanation: md`The answer uses the universalisability test and a capped-upside, large-downside comparison in plain words, then offers a path that keeps the investor's goal.`,
            concepts: ["pl10.categorical-imperative", "pl10.utilitarianism", "pl10.antifragility"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl10-r8", "pl10-r9", "pl10-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl10-l04-q1",
      type: "mcq",
      prompt: "\"Our tariff is the lowest in the region, so we should not raise it.\" What does Hume's is-ought gap say about this argument?",
      options: [
        "It is valid as it stands.",
        "It needs a value premise (for example that low tariffs are desirable) to reach the conclusion.",
        "Facts are irrelevant to policy.",
        "It is an ad hominem argument.",
      ],
      answer: 1,
      explanation: md`A factual premise alone cannot yield an "ought". The hidden premise is the value that keeps the debate honest.`,
      concepts: ["pl10.is-ought"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl10-l04-q2",
      type: "multi",
      prompt: "Which are formulations or features of Kant's categorical imperative? (Select all that apply.)",
      options: [
        "Act only on a maxim you could will to be a universal law.",
        "Treat humanity never merely as a means, always also as an end.",
        "Maximise total happiness.",
        "It binds regardless of what you happen to want.",
      ],
      answer: [0, 1, 3],
      explanation: md`Maximising total happiness is utilitarianism. Kant's imperative is categorical: it does not depend on your desires.`,
      concepts: ["pl10.categorical-imperative"],
      difficulty: 1,
    },
    {
      id: "pl10-l04-q3",
      type: "mcq",
      prompt: "Who introduced the trolley case, and who named it and added the footbridge variant?",
      options: [
        "Kant introduced it; Mill named it",
        "Philippa Foot (1967); Judith Jarvis Thomson",
        "Joshua Greene (2001); Taleb",
        "Bentham (1789); Hume",
      ],
      answer: 1,
      explanation: md`Foot, 1967; Thomson named "the trolley problem" in 1976 and developed the footbridge case in 1985.`,
      concepts: ["pl10.trolley-problem"],
      difficulty: 1,
    },
    {
      id: "pl10-l04-q4",
      type: "numeric",
      prompt: md`A pilot costs 2 units. With probability 0.25 it succeeds and is worth 12 units; otherwise it is worth 0. What is its expected net value (units)?`,
      answer: 1,
      tolerance: { abs: 0.01 },
      unit: "units",
      explanation: md`$0.25\times12 - 2 = 3 - 2 = 1$ unit. The loss is capped at 2 while the upside is 10 net: convex exposure.`,
      concepts: ["pl10.antifragility"],
      difficulty: 1,
    },
    {
      id: "pl10-l04-q5",
      type: "numeric",
      prompt: md`Payoff $f(x) = x^2$. $X$ is 1 or 5 with equal probability. What is $\mathbb{E}[f(X)] - f(\mathbb{E}[X])$?`,
      answer: 4,
      tolerance: { abs: 0.01 },
      explanation: md`$\mathbb{E}[X] = 3$, so $f(\mathbb{E}[X]) = 9$. $\mathbb{E}[f(X)] = (1 + 25)/2 = 13$. Difference $= 4$ (equal to the variance of $X$ for this $f$). Jensen's inequality: positive for a convex payoff.`,
      concepts: ["pl10.antifragility"],
      difficulty: 2,
    },
    {
      id: "pl10-l04-q6",
      type: "multi",
      prompt: "Which are standard objections to Pascal's wager? (Select all that apply.)",
      options: [
        "The many gods objection: the matrix has more than two columns.",
        "Belief cannot simply be chosen at will.",
        "Infinite payoffs let any tiny probability dominate (Pascal's mugging).",
        "Pascal did not know any probability theory.",
      ],
      answer: [0, 1, 2],
      explanation: md`Pascal was one of the founders of probability theory (with Fermat, 1654); the objections are about the premises, not his mathematics.`,
      concepts: ["pl10.pascals-wager"],
      difficulty: 2,
    },
    {
      id: "pl10-l04-q7",
      type: "decision",
      prompt: md`You must choose how to spend a fixed innovation budget at the ministry. Which approach is most antifragile?`,
      options: [
        { text: "One large flagship project on a single new technology with heavy penalties for delay.", score: 0.1, feedback: "Concave: many ways to lose badly, few ways to win big. Fragile." },
        { text: "Keep most of the budget on proven technology and put a small share into several capped, fast pilots, scaling the ones that work.", score: 1, feedback: "A barbell: safe core plus convex bets with capped losses and open upside." },
        { text: "Spread the budget evenly across ten medium-sized projects of similar risk.", score: 0.5, feedback: "Diversified, which helps, but each project is still medium-risk with no clear cap on losses: the fragile middle." },
      ],
      explanation: md`Antifragility comes from convex exposure: small, capped downsides and large possible upsides, with the core protected.`,
      concepts: ["pl10.antifragility"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl10-l04-f1", front: "Is-ought gap", back: "Hume, Treatise (1739 to 1740), Book III: no ought from facts alone; every \"should\" needs a value premise.", concepts: ["pl10.is-ought"] },
    { id: "pl10-l04-f2", front: "Hypothetical vs categorical imperative", back: "Hypothetical: if you want X, do Y. Categorical: binds whatever you want (Kant, Groundwork, 1785).", concepts: ["pl10.categorical-imperative"] },
    { id: "pl10-l04-f3", front: "Formula of humanity", back: "Treat humanity, in yourself and others, always as an end and never merely as a means.", concepts: ["pl10.categorical-imperative"] },
    { id: "pl10-l04-f4", front: "Kant's lying promise", back: "If everyone made lying promises, no promise would be believed: the maxim defeats itself when universalised.", concepts: ["pl10.categorical-imperative"] },
    { id: "pl10-l04-f5", front: "Utilitarianism: who and when", back: "Bentham (1789) and Mill (1861), in industrialising Britain: the right act maximises total well-being, everyone counting equally.", concepts: ["pl10.utilitarianism"] },
    { id: "pl10-l04-f6", front: "Mill on higher pleasures", back: "\"Better to be Socrates dissatisfied than a fool satisfied.\"", concepts: ["pl10.utilitarianism"] },
    { id: "pl10-l04-f7", front: "Trolley vs footbridge", back: "Same numbers (one for five). Most switch, few push: harm as a side effect vs harm as a means. Foot 1967, Thomson 1976/1985.", concepts: ["pl10.trolley-problem"] },
    { id: "pl10-l04-f8", front: "Moral Machine (Nature, 2018)", back: "About 40 million decisions from 233 countries and territories on self-driving dilemmas: shared preferences plus cultural differences.", concepts: ["pl10.trolley-problem"] },
    { id: "pl10-l04-f9", front: "Antifragile (Taleb, 2012)", back: "Gains from disorder, beyond robust. Mechanism: convex payoff; Jensen: E[f(X)] is at least f(E[X]).", concepts: ["pl10.antifragility"] },
    { id: "pl10-l04-f10", front: "Barbell strategy", back: "Most exposure very safe, a small part in capped high-upside bets; avoid the fragile middle.", concepts: ["pl10.antifragility"] },
    { id: "pl10-l04-f11", front: "Pascal's wager: the many gods objection", back: "The same logic applies to every possible deity promising a reward, so the matrix has many columns, not two.", concepts: ["pl10.pascals-wager"] },
    { id: "pl10-l04-f13", front: "Pascal's mugging (Bostrom): why are infinite payoffs a problem for decisions?", back: "Any tiny probability times a huge enough promised payoff dominates everything, so anyone with a big enough claim can exploit you. Ask for a real probability.", concepts: ["pl10.pascals-wager"] },
    { id: "pl10-l04-f14", front: "When does utilitarian reasoning go wrong?", back: "When it endorses sacrificing an innocent person for a higher total, ignores rights and fair distribution, or adds up guessed numbers as if they were data.", concepts: ["pl10.utilitarianism"] },
    { id: "pl10-l04-f12", front: "Say it well: is-ought", back: "\"I agree with the facts; I think we disagree about what we are optimising for, so let us say that out loud.\"", concepts: ["pl10.is-ought"] },
  ],
  scenarios: [
    {
      id: "pl10-s2",
      title: "Round it up for the minister?",
      context: md`Illustrative. You are preparing a ministerial brief on a PV plant's first year. Measured performance ratio is 78.6 %. The contractor's guarantee was 80 %. A senior colleague says: "Write 'about 80 %, in line with the guarantee'. The minister does not need decimals, and a shortfall becomes a headline."`,
      start: "n1",
      nodes: {
        n1: {
          md: md`What do you do first?`,
          choices: [
            { text: "Write \"about 80 %\" as asked; it is only 1.4 points.", next: "n2", score: 1, feedback: "\"In line with the guarantee\" is false, and it weakens the ministry's position against the contractor. Kant: you would not accept everyone writing briefs this way." },
            { text: "Separate the facts from the worry: the number is 78.6 %, below the 80 % guarantee; the concern is the headline. Propose wording that is accurate and frames the action.", next: "n3", score: 10, feedback: "Hume in practice: the fact is fixed; the disagreement is about values (reputation versus accuracy), and there is a way to honour both." },
            { text: "Refuse and tell the colleague it is unethical.", next: "n3", score: 5, feedback: "Right in substance, but you create a conflict when you could offer a better draft. Lead with the alternative." },
          ],
        },
        n2: {
          md: md`Two months later, the contractor disputes the liquidated damages for the performance shortfall and points to the ministry's own brief saying performance was "in line with the guarantee".`,
          choices: [
            { text: "Accept the lesson: correct the record with the director now, with the measured figure and the test report.", score: 4, feedback: "The honest recovery, but the damage to the ministry's position and your credibility is already done." },
          ],
        },
        n3: {
          md: md`Your colleague asks: "Fine, what would you write?"`,
          choices: [
            { text: "\"First-year performance ratio was 78.6 %, 1.4 points below the contractor's 80 % guarantee. Under the contract this triggers a performance remedy; we have notified the contractor and expect a corrective plan by [date].\"", score: 10, feedback: "Accurate, short, and it turns the shortfall into evidence that the ministry enforces its contracts. Good consequences and a universalisable rule." },
            { text: "\"Performance was close to expectations.\"", score: 3, feedback: "Vague to the point of misleading. It hides both the number and the action." },
          ],
        },
      },
      concepts: ["pl10.is-ought", "pl10.categorical-imperative", "pl10.utilitarianism"],
    },
  ],
};

export default lesson;
