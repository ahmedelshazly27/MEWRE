import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl02-l04",
  title: "Fat tails, black swans, Lindy and ergodicity",
  summary:
    "Four ideas for the risks that averages hide: fat tails (Mandelbrot, and Taleb's Mediocristan and Extremistan), black swans, the Lindy effect and ergodicity. You learn why one event can dominate a whole history, why the past can look safe right up to the day it is not, why old ideas tend to outlive new ones, and why the average of many people is not what happens to you over time.",
  minutes: 50,
  takeaway: "Where outcomes multiply or cascade, one extreme can outweigh everything else; plan for your own path, not the average, and never take a bet that includes ruin.",
  apply: "This week, list three risks in one of your projects or in your family's finances, mark each as thin-tailed or fat-tailed, and for the fat-tailed one write one step that caps the exposure (a spare, a second supplier, a cash reserve).",
  objectives: [
    "You can state each of the four ideas with its origin, evidence strength and limits.",
    "You can tell a thin-tailed quantity from a fat-tailed one and say why it changes how you plan.",
    "You can compute the ensemble and time-average growth of a repeated multiplicative gamble.",
    "You can apply the Lindy effect sensibly and say when it does not apply.",
  ],
  concepts: [
    { id: "pl02.fat-tails", name: "Fat tails", description: "Distributions in which extreme values are far more likely than a normal distribution predicts, so rare events dominate totals and averages are unstable (Extremistan).", competency: "pl-probability", related: ["pl02.black-swan", "pl02.law-of-large-numbers"] },
    { id: "pl02.black-swan", name: "Black swan", description: "Taleb's term for an outlier with extreme impact that is explained as predictable only afterwards.", competency: "pl-probability", related: ["pl02.fat-tails", "pl02.survivorship-bias"] },
    { id: "pl02.lindy", name: "Lindy effect", description: "For non-perishable things such as ideas, books and technologies, expected remaining life grows with age: the longer something has lasted, the longer it is likely to last.", competency: "pl-probability", related: ["pl02.fat-tails"] },
    { id: "pl02.ergodicity", name: "Ergodicity", description: "A process is ergodic when the average over many people equals the average over time for one person; multiplicative gambles with ruin are not, so the expected value misleads.", competency: "pl-probability", related: ["pl02.kelly", "pl02.expected-value"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four ideas about the risks averages hide",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Grids, projects, markets and careers are shaped less by average days than by a few extreme ones: a once-in-decades sandstorm, a supplier collapse, a currency shock, a single deal that makes a company. If you plan with averages and bell curves you will be calm for years and then badly surprised. These four ideas tell you when the average is safe to use and when you must plan for the tail and, above all, **avoid ruin**.`,
        },
        {
          kind: "timeline",
          title: "Rare birds, crashes and one path through time",
          events: [
            { year: 100, label: "Juvenal's 'rare bird' (around 100 CE)" },
            { year: 1697, label: "Dutch sailors see black swans in Australia" },
            { year: 1877, label: "Boltzmann's statistical physics" },
            { year: 1912, label: "Russell's chicken" },
            { year: 1963, label: "Mandelbrot finds fat tails in cotton prices" },
            { year: 1964, label: "Goldman's 'Lindy's Law'" },
            { year: 1987, label: "Black Monday crash" },
            { year: 2007, label: "Taleb's The Black Swan" },
            { year: 2019, label: "Peters on ergodicity in economics" },
          ],
          caption: "Old images, modern mathematics: most of these ideas became popular only after the 2008 financial crisis.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Benoit Mandelbrot?",
          md: md`**Benoit Mandelbrot** (1924 to 2010) was born in Warsaw, Poland, to a Jewish family that moved to France in 1936; he survived the German occupation of France during the Second World War partly in hiding. He spent most of his career at **IBM's research centre** near New York, where early computers let him study messy real data. He is best known for **fractals**, shapes that look rough at every scale, like a coastline. In the early 1960s economists were building modern finance on the bell curve; Mandelbrot's 1963 study of cotton prices showed that real markets jump far more than a bell curve allows. His warning was largely ignored for decades. **Why it matters here:** he was the first to show, with data, that some quantities have fat tails.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Nassim Nicholas Taleb?",
          md: md`**Nassim Nicholas Taleb** (born 1960) grew up in Amioun, Lebanon, in a Greek Orthodox family. The Lebanese civil war (1975 to 1990), which broke a prosperous, apparently stable country, shaped his view that calm can end suddenly. He worked for many years as an options trader on Wall Street and later became a writer and professor at New York University. *The Black Swan* appeared in 2007, months before the **2008 global financial crisis**, when the collapse of American housing loans spread through banks worldwide; the timing made him famous. His style is combative and critics find some claims overstated, but his ideas are now standard in risk management. **Why it matters here:** most of this lesson's vocabulary (Mediocristan, Extremistan, black swan, Lindy) comes through him.`,
        },
        {
          kind: "md",
          md: md`### 1. Fat tails

- **Memorise:** In some quantities, one extreme value can outweigh everything else put together. In those, the average is unstable and the tail is the story.
- **Origin:** Benoit Mandelbrot, "The Variation of Certain Speculative Prices" (*Journal of Business*, 1963), showed that cotton price changes had far more extreme moves than a normal (bell-curve) distribution allows, and proposed power-law models. Nassim Nicholas Taleb popularised the contrast as **Mediocristan** (thin tails: height, weight, daily electricity demand) and **Extremistan** (fat tails: wealth, book sales, market crashes, city sizes) in *The Black Swan* (2007).
- **Why it holds:** Thin tails arise when many small, independent effects add up (the central limit theorem gives a bell curve). Fat tails arise when effects multiply, feed on themselves or cascade: rich-get-richer, contagion, failures that trigger other failures.
- **Evidence strength:** **Solid.** Financial returns, insured losses, city sizes and firm sizes are well documented as fat-tailed; the exact tail shape is debated.
- **Limits:** Not everything is fat-tailed: the bell curve is fine for heights or measurement error. And "fat tails" is not an excuse to stop estimating; it is a reason to look at the worst cases explicitly.
- **Example:** On 19 October 1987 (see the box below) the Dow Jones index fell 22.6 % in one day. With a typical daily volatility of about 1 %, a normal model says that is more than 20 standard deviations, an event that should essentially never happen.
- **Say it well:** "This is the kind of number where one bad day can matter more than all the normal ones."`,
        },
        {
          kind: "md",
          md: md`| Move larger than | Normal distribution | Fat-tailed (Student t, 3 degrees of freedom, same standard deviation) |
|---|---|---|
| 3 standard deviations | about 1 in 370 | about 1 in 72 |
| 4 standard deviations | about 1 in 15,800 | about 1 in 160 |
| 5 standard deviations | about 1 in 1.7 million | about 1 in 310 |
| 6 standard deviations | about 1 in 500 million | about 1 in 530 |

*Two-sided probabilities, computed. Near the centre the two curves look alike; in the tail the fat-tailed one is hundreds to millions of times more likely to produce an extreme.*`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Black Monday, and what is the Dow?",
          md: md`The **Dow Jones Industrial Average** ("the Dow") is an index of the share prices of 30 large American companies, published since 1896 and still the most quoted measure of the US stock market. On **Monday 19 October 1987** it fell 22.6 % in a single day, still its largest one-day percentage fall; markets around the world fell with it. Economists still debate the causes: high prices after a long boom, computer-driven selling by funds using "portfolio insurance", and panic feeding on itself. The index recovered its earlier peak within about two years. **Why it matters here:** a bell-curve model said a day like this should essentially never happen; it happened on an ordinary Monday.`,
        },
        {
          kind: "explain",
          prompt: "Why do quantities built from many small added effects have thin tails, while quantities that multiply or cascade have fat ones?",
          answer: "When many small, independent effects are added, the highs and lows cancel, so the total clusters around the middle and a bell curve appears. No single effect can move the total much. When effects multiply or feed on each other (wealth earning returns, one failure triggering others, panic spreading), a single run of good or bad luck compounds into a huge value. That makes extreme values far more common, and one case can dominate the total.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Juvenal, de Vlamingh and Russell's chicken",
          md: md`**Juvenal** was a Roman poet who wrote biting *Satires* around 100 CE, when the Roman Empire was at its height; his "rare bird, very like a black swan" meant something that does not exist. **Willem de Vlamingh** was a Dutch sea captain working for the **Dutch East India Company**, the giant trading company that ran Dutch trade with Asia. In 1697, searching the west coast of Australia for a lost ship, his crew saw black swans on a river later named the Swan River, where the city of Perth stands today. **Bertrand Russell** (1872 to 1970) was a British philosopher and mathematician, later a Nobel laureate in literature (1950). In *The Problems of Philosophy* (1912) he described a chicken fed every day by the farmer who one day wrings its neck instead. **Why it matters here:** both images express the old problem of **induction**: no number of past observations proves the future will match them.`,
        },
        {
          kind: "md",
          md: md`### 2. Black swans

- **Memorise:** A black swan is a rare event with huge impact that everyone explains afterwards as if it had been predictable.
- **Origin:** The Roman poet Juvenal used "a rare bird, very like a black swan" for something that does not exist. Europeans assumed all swans were white until Willem de Vlamingh's expedition saw black swans in Western Australia in 1697. Taleb used the image in *Fooled by Randomness* (2001) and built *The Black Swan* (2007) around three features: an outlier, extreme impact, and explanation only in hindsight.
- **Why it holds:** In Extremistan, history is a small sample of the possible; the absence of a disaster in your data is weak evidence of its absence. Taleb's **turkey** (adapted from Bertrand Russell's chicken, 1912) is fed every day for a thousand days, and its confidence peaks the day before it is slaughtered.
- **Evidence strength:** **A concept, not a testable law.** Its value is as a warning. Critics note the term is often used loosely for events that were foreseeable; Taleb himself has said the COVID-19 pandemic was not a black swan, because pandemics had been widely predicted.
- **Limits:** "Unpredictable" does not mean "nothing can be done": you cannot predict the event, but you can reduce exposure to its consequences (redundancy, insurance, buffers, avoiding ruin).
- **Example:** A PV plant's design is fine for every recorded dust storm; the one that matters is the one outside the record.
- **Say it well:** "I cannot tell you what the surprise will be, but I can make sure it does not sink us."`,
        },
        {
          kind: "matrix",
          title: "Taleb's four quadrants: when statistics can be trusted",
          xAxis: ["Simple payoff (yes or no, bounded)", "Complex payoff (open-ended impact)"],
          yAxis: ["Thin tails (Mediocristan)", "Fat tails (Extremistan)"],
          cells: [
            { label: "Quadrant 3: manageable", detail: "Fat tails but bounded exposure, for example a capped bet or an insured loss" },
            { label: "Quadrant 4: danger zone", detail: "Fat tails and open-ended exposure: leverage, uninsured concentration, unhedged currency risk. Models fail here; cut exposure" },
            { label: "Quadrant 1: textbook statistics work", detail: "For example, whether a module passes a flash test" },
            { label: "Quadrant 2: statistics work fairly well", detail: "For example, average energy yield across many plants" },
          ],
          caption: "Adapted from Taleb's 2008 essay 'The Fourth Quadrant'. The practical rule: move exposures out of the top-right cell, rather than trying to forecast it better.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Lindy's, and who was Albert Goldman?",
          md: md`**Lindy's** was a delicatessen restaurant on Broadway in New York, famous from the 1920s to the 1960s as a meeting place for actors, comedians and show-business people. In 1964 television was the new mass medium in America, and comedians who appeared often used up their material quickly, so their careers were a favourite topic at the tables. **Albert Goldman** (1927 to 1994) was an American writer and cultural critic, later known for biographies of Elvis Presley and John Lennon, who wrote up their folklore as "Lindy's Law". **Why it matters here:** a joke about comedians' careers became a serious claim about how long ideas and technologies survive.`,
        },
        {
          kind: "md",
          md: md`### 3. The Lindy effect

- **Memorise:** For things that do not wear out, such as ideas, books, technologies and institutions, every extra year of survival increases the expected remaining life.
- **Origin:** Albert Goldman, "Lindy's Law" (*The New Republic*, 1964), on the folklore of comedians at Lindy's delicatessen in New York: the more a comedian had already been on television, the longer his career was likely to last. Benoit Mandelbrot later gave it a power-law form, and Taleb extended it to all non-perishable things in *Antifragile* (2012).
- **Why it holds:** If lifetimes follow a power law, survivors are disproportionately the robust ones, so expected remaining life rises in proportion to age:`,
        },
        { kind: "equation", formula: "pl02-lindy" },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Mixed.** It is a sound consequence of power-law lifetimes and fits some data (for example, the survival of books in print), but rigorous tests are few and it is often stretched as a slogan.
- **Limits:** It does not apply to perishable things that age (people, machines, batteries); and it is a statement about averages, not a guarantee for any one item. A new technology can still displace an old one.
- **Example:** Arithmetic, contracts and double-entry bookkeeping have lasted centuries; this year's fashionable management framework has lasted two years. Expect the first to outlive the second.
- **Say it well:** "It has been around for decades, which is a decent sign it will be around for decades more."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Boltzmann, Gell-Mann and Ole Peters?",
          md: md`**Ludwig Boltzmann** (1844 to 1906) was an Austrian physicist in Vienna. In the late nineteenth century scientists still argued about whether atoms existed; Boltzmann explained heat and gases as the statistics of enormous numbers of moving molecules. His "ergodic" idea was that one molecule followed over a long time behaves like a crowd of molecules seen at one moment. **Murray Gell-Mann** (1929 to 2019) was an American physicist who won the 1969 Nobel prize for classifying subatomic particles (he named the **quark**) and co-founded the **Santa Fe Institute**, a centre for the study of complex systems. **Ole Peters** is a physicist at the London Mathematical Laboratory who works with that institute. **Why it matters here:** a nineteenth-century physics question, "is the crowd average the same as one path over time?", turns out to be the key question for anyone who invests or takes risks.`,
        },
        {
          kind: "md",
          md: md`### 4. Ergodicity

- **Memorise:** The average over many people is not the same as the average over time for one person. When they differ, plan for your own path, not the crowd's average.
- **Origin:** The word comes from Ludwig Boltzmann's statistical mechanics (1870s and 1880s). Physicist Ole Peters, with Murray Gell-Mann (2016), and in "The ergodicity problem in economics" (*Nature Physics*, 2019), argued that much of economics wrongly uses ensemble averages for decisions individuals face over time.
- **Why it holds:** When wealth **multiplies** each round, losses compound. The arithmetic mean of the growth factors describes a huge crowd of players at one moment; the geometric mean describes one player over many rounds. Ruin, once reached, cannot be averaged away.`,
        },
        { kind: "equation", formula: "pl02-time-average" },
        {
          kind: "chart",
          chart: "line",
          title: "Peters' coin: +50 % on heads, -40 % on tails, starting at 100",
          xKey: "round",
          xLabel: "Number of tosses",
          yLabel: "Wealth",
          series: [
            { key: "ensemble", label: "Average across many players" },
            { key: "typical", label: "Typical single player (half heads)" },
          ],
          data: [
            { round: "0", ensemble: 100, typical: 100 },
            { round: "2", ensemble: 110.3, typical: 90 },
            { round: "4", ensemble: 121.6, typical: 81 },
            { round: "6", ensemble: 134, typical: 72.9 },
            { round: "8", ensemble: 147.7, typical: 65.6 },
            { round: "10", ensemble: 162.9, typical: 59 },
            { round: "12", ensemble: 179.6, typical: 53.1 },
            { round: "14", ensemble: 198, typical: 47.8 },
            { round: "16", ensemble: 218.3, typical: 43 },
            { round: "18", ensemble: 240.7, typical: 38.7 },
            { round: "20", ensemble: 265.3, typical: 34.9 },
          ],
          caption: "The expected factor per toss is 1.05 (+5 %), so the average grows. The time-average factor is the square root of 1.5 × 0.6, about 0.949 (-5.1 %), so the typical player shrinks. A few lucky players hold almost all the wealth.",
        },
        {
          kind: "explain",
          prompt: "In Peters' coin game, how can the average wealth across all players keep growing while the typical player keeps getting poorer?",
          answer: "A win multiplies wealth by 1.5 and a loss by 0.6, so one win and one loss, the typical pair, leaves you with 0.9 of what you had: the typical path shrinks. The crowd average is pulled up by a tiny number of players who had long lucky runs and became enormously rich. Those few dominate the average, while almost everyone else loses. You live one path, so the time average, not the crowd average, is what happens to you.",
        },
        {
          kind: "md",
          md: md`- **Evidence strength:** **Solid** as mathematics (the coin example is simple arithmetic). **Contested** as a critique of economics: economists such as Jason Doctor, Peter Wakker and Tong Wang (2020) replied that expected utility with logarithmic utility already captures this, which is exactly Bernoulli's and Kelly's answer from lesson 2.
- **Limits:** Additive, small, repeated bets are close to ergodic, and expected value works for them. The problem bites with multiplicative stakes, leverage and any chance of ruin.
- **Example:** Bet only a fraction of your wealth on each toss of Peters' coin and the picture changes: staking 25 % gives factors 1.125 and 0.9, a time-average growth of about +0.6 % per toss. 25 % is exactly the Kelly fraction for this coin.
- **Say it well:** "On average it works, but I only get one life, so I care what happens on my path, not on the average path."`,
        },
        { kind: "sources", refs: ["pl02-r8", "pl02-r9", "pl02-r10"] },
      ],
    },
    {
      layer: "applied",
      title: "Working with tails and time",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Why the 'positive expected value' coin ruins you",
          given: md`Peters' coin: each toss multiplies your wealth by 1.5 on heads and 0.6 on tails, with equal probability. You start with 100 and must stake all your wealth on each toss.`,
          steps: [
            { md: md`**Ensemble view:** expected factor $0.5 \times 1.5 + 0.5 \times 0.6 = 1.05$. After 20 tosses the average across players is $100 \times 1.05^{20} \approx 265$.` },
            { md: md`**Time view:** over two tosses, one head and one tail is the typical result: $1.5 \times 0.6 = 0.9$. Per toss, $\sqrt{0.9} \approx 0.949$.` },
            { md: md`**Typical player after 20 tosses:** $100 \times 0.9^{10} \approx 34.9$. He has lost about two thirds.` },
            { md: md`**Why both are true:** the average is pulled up by a tiny number of players with long runs of heads (20 heads gives $100 \times 1.5^{20}$, over 330,000). Almost everyone else loses.` },
            { md: md`**The fix is sizing, not forecasting:** stake 25 % per toss and the time-average factor becomes $\sqrt{1.125 \times 0.9} \approx 1.006$, positive growth for the typical player.` },
          ],
          result: md`A bet can have a positive expected value and still make almost everyone who takes it poorer over time. When outcomes multiply, ask what the **typical path** does, and size so that a bad run cannot end the game.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: Lindy estimates",
          given: md`Assume power-law lifetimes. A procurement practice has been in use for 40 years; a new project-management app has been used for 2 years.`,
          steps: [
            { md: md`With $\alpha = 2$, expected remaining life equals age, $t/(\alpha - 1) = t$.` },
            { md: md`Expected remaining life of the 40-year practice with $\alpha = 2$:`, hidden: true, check: { prompt: "Expected remaining life, alpha = 2 (years)", answer: 40, unit: "years", tolerance: { abs: 0.5 } } },
            { md: md`With a thinner tail, $\alpha = 3$, expected remaining life is $t/2$.` },
            { md: md`Expected remaining life of the 40-year practice with $\alpha = 3$:`, hidden: true, check: { prompt: "Expected remaining life, alpha = 3 (years)", answer: 20, unit: "years", tolerance: { abs: 0.5 } } },
          ],
          result: md`The 40-year practice is expected to last another 20 to 40 years; the 2-year app another 1 to 2. That does not mean the app is bad; it means you should not build a 25-year process that depends on it without an exit plan.`,
        },
        {
          kind: "question",
          question: {
            id: "pl02-l04-p1",
            type: "numeric",
            prompt: md`A gamble multiplies your whole stake by 1.6 on heads and 0.5 on tails, with equal probability. What is the time-average growth per toss (in %) if you stake everything each time? (Negative for a loss.)`,
            answer: -10.56,
            tolerance: { abs: 0.1 },
            unit: "%",
            explanation: md`Expected factor $0.5 \times 1.6 + 0.5 \times 0.5 = 1.05$ (+5 %), but the time-average factor is $\sqrt{1.6 \times 0.5} = \sqrt{0.8} \approx 0.894$, so about **-10.6 %** per toss for the typical player.`,
            concepts: ["pl02.ergodicity"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Planning for the tail",
      blocks: [
        {
          kind: "md",
          md: md`### Thin or fat? A quick sort

| Usually thin-tailed (averages are fine) | Usually fat-tailed (plan for the extreme) |
|---|---|
| Daily output of a large PV fleet in a normal month | Losses from a single extreme dust or wind event |
| Module flash-test results in a batch | Project cost overruns on large, novel projects |
| Commute times on a normal day | Startup outcomes and investment returns |
| Electricity use of a typical household | Currency, commodity and market crashes |

### Habits for fat-tailed risks

- **Ask "what is the worst case, and can we survive it?"** before "what is the average?".
- **Prefer redundancy and buffers** where the tail is open-ended (spares, dual suppliers, cash reserves).
- **Cap exposure** rather than trying to forecast better: insurance, contract caps, staged commitments.
- **Respect the old** where it has survived many shocks (Lindy), and give the new a trial before betting the system on it.
- **Never take a bet that includes ruin**, however good its average.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Cost overruns on big projects",
          md: md`*How Big Things Get Done* (2023), by Bent Flyvbjerg (a Danish professor at the University of Oxford known for research on megaprojects) and the writer Dan Gardner, reports that cost overruns on many types of large projects follow fat-tailed distributions, with a minority of projects producing extreme overruns. The finding is widely cited, but check the specific project types and figures in the book before quoting numbers in a ministry document.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **"It has never happened" as evidence.** In a fat-tailed world, a clean record is weak evidence; the turkey had a perfect record too.
- **Calling everything a black swan.** If the risk was on the register, it was a known risk you chose not to mitigate. Use the term sparingly or it sounds like an excuse.
- **Lindy as a slogan against all change.** It is about expected lifetimes, not about which option is better today.
- **Using ergodicity to sound clever.** Say "I only get one path" instead; it carries the same idea without the jargon.`,
        },
        {
          kind: "checklist",
          title: "Before approving a plan with tail risk",
          items: [
            "Is the quantity thin-tailed (sum of many small effects) or fat-tailed (multiplying, cascading)?",
            "What is the worst plausible outcome, and is it survivable for the project, the budget or the family?",
            "Is there any path to ruin, however unlikely? Remove it first.",
            "Is the exposure capped (insurance, contract limits, staged commitment)?",
            "Am I relying on a short history to say something cannot happen?",
          ],
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend at a diwaniya, in under a minute, why a bet with a positive average can still make most people poorer over time. Use a simple coin example, no jargon.",
          keyPoints: [
            "Describes a repeated bet where wealth multiplies (for example +50 % or -40 % of everything).",
            "Shows the average across many people goes up while a typical person goes down (one win and one loss leaves 90 %).",
            "Explains that a few very lucky people pull the average up.",
            "Concludes with the practical lesson: never stake everything; bet a fraction so a bad run cannot ruin you.",
            "Plain language; does not need the word 'ergodicity'.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl02-l04-p2",
            type: "short",
            prompt: md`A relative wants to move almost all the family's savings into one asset because "it has gone up every year for 20 years, it never falls". Write what you would say (4 to 6 sentences): respectful of an elder, clear, and using fat tails, black swans and ruin without jargon.`,
            rubric: [
              "Respectful opening that acknowledges the asset's good record and the relative's judgement.",
              "Explains that a long calm record does not prove the bad year cannot come (the turkey idea, said simply).",
              "Points out that one bad event can wipe out many good years when everything is in one place (fat tails, concentration).",
              "Separates the question of whether the asset is good from how much to put in, and proposes a specific share or a staged approach.",
              "Keeps a reserve that cannot be lost, framed as protecting the family rather than doubting the relative.",
              "No jargon and no lecturing tone.",
            ],
            modelAnswer: md`"Twenty good years is a strong record, and I understand why you trust it. What worries me is that the years that hurt people most are usually the ones nobody saw coming; until it happens, the record always looks perfect. If almost everything is in one place, one bad year can take back what twenty good years gave, and the family would have nothing to fall back on. I would be happy to put a good part in, say a third, and keep the rest spread out, with enough set aside that no single surprise can hurt us. That way, if it keeps rising we still gain, and if it ever falls we are still standing."`,
            explanation: md`The best answers separate "good asset" from "safe stake", use the idea of ruin as the reason, and honour the elder's view while changing the size of the decision.`,
            concepts: ["pl02.fat-tails", "pl02.black-swan", "pl02.ergodicity"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl02-l04-q1",
      type: "multi",
      prompt: "Which of these are usually fat-tailed (Extremistan)? (Select all that apply.)",
      options: [
        "Adult height in Kuwait",
        "Book sales per author",
        "Personal wealth",
        "Daily market index returns",
        "Weight of a standard bag of cement",
      ],
      answer: [1, 2, 3],
      explanation: md`Sales, wealth and market returns are driven by multiplicative, self-reinforcing processes. Height and manufactured weights are sums of many small effects and are close to normal.`,
      concepts: ["pl02.fat-tails"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl02-l04-q2",
      type: "mcq",
      prompt: "Which three features define a black swan in Taleb's book?",
      options: [
        "Common, low impact, predictable",
        "An outlier, extreme impact, and explanations that make it seem predictable only afterwards",
        "Any bad event that was not insured",
        "A risk that was on the register but not mitigated",
      ],
      answer: 1,
      explanation: md`Rarity, extreme impact and retrospective predictability. A known, registered risk that was ignored is not a black swan.`,
      concepts: ["pl02.black-swan"],
      difficulty: 1,
    },
    {
      id: "pl02-l04-q3",
      type: "numeric",
      prompt: md`Under a power-law lifetime with $\alpha = 2$, what is the expected remaining life (years) of a design standard that has been in use for 25 years?`,
      answer: 25,
      tolerance: { abs: 0.5 },
      unit: "years",
      explanation: md`$t/(\alpha - 1) = 25/1 = 25$ years. Lindy: for non-perishable things, expected remaining life is proportional to age.`,
      concepts: ["pl02.lindy"],
      difficulty: 1,
    },
    {
      id: "pl02-l04-q4",
      type: "mcq",
      prompt: "For which of these is the Lindy effect NOT a sensible guide?",
      options: ["A classic textbook", "A legal principle", "A 15-year-old inverter", "A programming language"],
      answer: 2,
      explanation: md`Inverters are perishable: they wear out, so their remaining life falls with age. Lindy applies to non-perishable things such as ideas, texts and institutions.`,
      concepts: ["pl02.lindy"],
      difficulty: 1,
    },
    {
      id: "pl02-l04-q5",
      type: "decision",
      prompt: md`You are advising on a supply contract for a major project. One supplier is 8 % cheaper but would be the single source for a critical component, with no penalty cap on your side if it fails to deliver. What do you recommend?`,
      options: [
        { text: "Take the cheaper single source; the average saving is clear.", score: 0.2, feedback: "The saving is visible; the tail (a whole project delayed, open-ended exposure) is not. This sits in Taleb's fourth quadrant." },
        { text: "Take it, but add a qualified second source or strategic spares and negotiate delivery security, accepting some of the saving as the price of cutting the tail.", score: 1, feedback: "Keeps most of the benefit while removing the path to a catastrophic outcome." },
        { text: "Reject all cheaper suppliers as too risky.", score: 0.4, feedback: "Overreaction: the issue is the concentrated, uncapped exposure, which can be fixed." },
      ],
      explanation: md`With fat-tailed, open-ended exposures, change the exposure rather than trusting the forecast.`,
      concepts: ["pl02.fat-tails", "pl02.black-swan"],
      difficulty: 2,
    },
    {
      id: "pl02-l04-q6",
      type: "mcq",
      prompt: "A process is non-ergodic when:",
      options: [
        "Its average across many people at one time differs from the average over time for one person",
        "It has no randomness",
        "It follows a normal distribution",
        "Its expected value is negative",
      ],
      answer: 0,
      explanation: md`Peters' coin has a positive expected value (ensemble average) and a negative time average. That gap is non-ergodicity.`,
      concepts: ["pl02.ergodicity"],
      difficulty: 2,
      diagnostic: true,
    },
  ],
  flashcards: [
    { id: "pl02-l04-f1", front: "Fat tails: who first showed them in prices?", back: "Benoit Mandelbrot, 1963, on cotton prices (Journal of Business).", concepts: ["pl02.fat-tails"] },
    { id: "pl02-l04-f2", front: "Taleb's Mediocristan vs Extremistan", back: "Thin tails, where no single case moves the total (height), vs fat tails, where one case can dominate (wealth).", concepts: ["pl02.fat-tails"] },
    { id: "pl02-l04-f3", front: "Black Monday (fat tails example)", back: "19 October 1987: the Dow fell 22.6 % in a day, over 20 standard deviations on a normal model.", concepts: ["pl02.fat-tails"] },
    { id: "pl02-l04-f4", front: "Black swan: three features", back: "Outlier, extreme impact, explained as predictable only in hindsight (Taleb, 2007).", concepts: ["pl02.black-swan"] },
    { id: "pl02-l04-f5", front: "Where the black swan image comes from", back: "Juvenal's 'rare bird'; Europeans assumed all swans were white until de Vlamingh's expedition saw black swans in Western Australia in 1697.", concepts: ["pl02.black-swan"] },
    { id: "pl02-l04-f6", front: "Taleb's turkey", back: "Fed for a thousand days, most confident the day before it is slaughtered: a clean record is weak evidence in fat-tailed worlds.", concepts: ["pl02.black-swan"] },
    { id: "pl02-l04-f7", front: "Lindy effect: origin", back: "Albert Goldman, 'Lindy's Law', 1964, on comedians who met at Lindy's deli in New York.", concepts: ["pl02.lindy"] },
    { id: "pl02-l04-f8", front: "Lindy formula", back: md`Power-law lifetimes: expected remaining life $= t/(\alpha - 1)$, equal to age when $\alpha = 2$.`, concepts: ["pl02.lindy"] },
    { id: "pl02-l04-f9", front: "Peters' coin (+50 % / -40 %)", back: "Expected factor 1.05 per toss, time-average factor about 0.949: the average grows, the typical player shrinks.", concepts: ["pl02.ergodicity"] },
    { id: "pl02-l04-f10", front: "Say it well: ergodicity", back: "\"On average it works, but I only get one path.\"", concepts: ["pl02.ergodicity"] },
    { id: "pl02-l04-f11", front: "Why do some quantities have fat tails?", back: "Their effects multiply, reinforce themselves or cascade, so one extreme case can outweigh all the others.", concepts: ["pl02.fat-tails"] },
    { id: "pl02-l04-f12", front: "When does the Lindy effect fail?", back: "For perishable things that wear out with age, such as people, machines, inverters and batteries.", concepts: ["pl02.lindy"] },
    { id: "pl02-l04-f13", front: "On a ministry supply contract, what is the fat-tail move for a cheap single-source critical component?", back: "Cap the exposure (a second source, strategic spares or delivery security) rather than trust the forecast.", concepts: ["pl02.fat-tails"] },
    { id: "pl02-l04-f14", front: "Who is Nassim Nicholas Taleb?", back: "A Lebanese-born former options trader and writer whose The Black Swan (2007) appeared just before the 2008 financial crisis.", concepts: ["pl02.black-swan"] },
  ],
};

export default lesson;
