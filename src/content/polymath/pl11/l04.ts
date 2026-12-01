import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl11-l04",
  title: "The wider map: history, science and society in conversation",
  summary:
    "Part 2 of the review map: the thirteen knowledge modules (world and modern history, the Arab and Islamic world, physics, life and the brain, mathematics, technology and AI, politics, money, language and culture, meaning and belief, health, law) organised by field with the situation that calls for each. Two habits for using knowledge well (testing a historical analogy, and telling a mechanism from a metaphor), four cross-field combinations worked through, and two integrated scenarios.",
  minutes: 40,
  takeaway:
    "Knowledge gives your thinking tools real cases and mechanisms: test every historical analogy by its differences, check that a borrowed science idea is a mechanism and not a metaphor, and combine across fields.",
  apply:
    "This week, when someone in a meeting or diwaniya draws a comparison with the past ('this is like 1986', 'like the pearls'), ask yourself or them one question: what is alike and what is different? Write down the two strongest differences afterwards.",
  objectives: [
    "You can locate any idea from the thirteen knowledge modules by field and name the situation that calls for it.",
    "You can test a historical analogy with Neustadt and May's likenesses-and-differences check before using it.",
    "You can tell when an idea borrowed from physics or biology is a real mechanism and when it is only a metaphor.",
    "You can combine an idea from a knowledge module with a thinking tool (history with incentives, entropy with stocks and flows, money with game theory, growth curves with Amara's law) into one recommendation.",
  ],
  concepts: [
    { id: "pl11.wider-map", name: "Review map of the knowledge modules", description: "The thirteen knowledge modules of the track (history, the Arab and Islamic world, physics, life, mathematics, technology, politics, money, culture, belief, health, law) organised by field, with the situation that calls for each; they supply the cases and mechanisms the thinking tools work on.", competency: "pl-thinking", related: ["pl11.review-map", "pl11.cross-field-combination"] },
    { id: "pl11.historical-analogy", name: "Historical analogy and the likenesses-differences test", description: "Comparing a present situation with a past one is powerful and risky; Neustadt and May (1986) advise listing the likenesses and the differences, and separating what is known, unclear and presumed, before letting the analogy guide a decision.", competency: "pl-thinking", related: ["pl11.wider-map", "pl13.appeasement", "pl04.reference-class"] },
    { id: "pl11.metaphor-vs-mechanism", name: "Metaphor versus mechanism", description: "When an idea is borrowed from another field (entropy, evolution, quantum, equilibrium), check whether its actual mechanism operates in the new setting or whether it is only a picture; metaphors can explain, but only mechanisms can predict.", competency: "pl-thinking", related: ["pl15.second-law", "pl07.le-chatelier", "pl11.all-models-wrong"] },
    { id: "pl11.cross-field-combination", name: "Cross-field combination", description: "Joining an idea from a knowledge module with a thinking tool so that one supplies the mechanism or case and the other the way to reason about it: history with incentives, entropy with stocks and flows, money with game theory, growth curves with Amara's law.", competency: "pl-thinking", related: ["pl11.model-combination", "pl20.bank-run", "pl14.rentier-state", "pl17.logistic-limit"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Part 2 of the map, and two habits for using knowledge",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`The first ten modules gave you tools for thinking. The thirteen knowledge modules gave you something to think **about**: what happened in the world and in the Gulf, how energy, life and money actually work, how states and laws are built. In a diwaniya, history and money come up far more often than game theory; in a ministry, physics and budgets more than Bayes. This lesson puts that knowledge on the same map, and shows how to join it to the tools so that it becomes judgement rather than trivia.`,
        },
        {
          kind: "md",
          md: md`### The review map, part 2: history and the Arab world

| Field (module) | Ideas | Reach for them when... |
|---|---|---|
| **World history to 1900** (12) | Human origins and dispersal; the farming revolution, its independent centres and its costs; the first states, writing as accounting and written law; the Bronze Age collapse; the axial age, the classical empire toolkit and legitimacy through universal ideas; the fall of the western Roman Empire; the caliphates, Song China, the Mongol world system and the Black Death; printing, the Columbian exchange, the scientific revolution and the Enlightenment, the Industrial Revolution; the great divergence (Diamond, Pomeranz, institutions) | Someone explains "why the West won", why empires rise and fall, or why one invention changed everything |
| **The modern world** (13) | The July crisis and the alliance system; the end of four empires, the three wartime promises and the mandates; Versailles; the Russian revolutions and totalitarianism; the Great Depression and its three explanations; appeasement and Munich; the Holocaust; the post-war order; the Cold War, containment and nuclear deterrence; decolonisation; the Arab-Israeli conflict and its different narratives; the oil age; the end of the USSR, Kuwait's invasion and liberation, globalisation and China's rise, 9/11, the 2008 crisis; "end of history" versus "clash of civilisations" | The news needs a backstory, or someone says "this is 1914 again" or "this is Munich" |
| **The Arab and Islamic world** (14) | Arabia between empires, the caravan trade, Dilmun and Failaka, tribe and poetry; the rise of Islam, the conquests, the succession and the first fitna, the Umayyad state, tradition and academic history; the translation movement and the House of Wisdom, Abbasid scholars, al-Andalus, the "end of Islamic science" myth; the Ottomans, the decline debate, defensive modernisation, the printing question, the Nahda; the Bani Utbah, pearling, the 1899 agreement, the rentier state, the 1962 constitution, invasion and liberation | Diwaniya debates on Arab history, explaining Kuwait to a foreign partner, "why did the Arab world fall behind?" |`,
        },
        {
          kind: "explain",
          prompt: "Why does knowing history make you better at using incentives or game theory, not just at quoting dates?",
          answer: "The thinking tools say what tends to happen given certain payoffs and rules, but they do not tell you what the payoffs and rules actually are in a given place. History supplies that: who holds power, which promises were broken before, what people remember and fear. Without it, you apply a correct model to the wrong situation; with it, you can see, for example, why a subsidy exists, why a tribe or a parliament reacts as it does, or why a rival will not trust an offer.",
        },
        {
          kind: "md",
          md: md`### Part 2 continued: science, mathematics and technology

| Field (module) | Ideas | Reach for them when... |
|---|---|---|
| **Physics and the universe** (15) | Newton's laws and universal gravitation; the clockwork universe and chaos; conservation of energy; the second law, entropy and the Carnot limit; the arrow of time; fields and light; special relativity and time dilation (GPS); $E = mc^2$; general relativity; photons, uncertainty and quantum probability; the Big Bang; dark matter and dark energy | An energy claim sounds too good, a forecast assumes perfect prediction, or someone borrows "quantum" or "entropy" for business |
| **Life, evolution and the brain** (16) | Natural selection and fitness; common descent; antibiotic resistance; evolution myths; Mendelian inheritance and the double helix; the central dogma; genes and environment, heritability; germ theory, the Semmelweis story, vaccination, herd immunity; randomised controlled trials; neurons, plasticity, memory as reconstruction, sleep and memory; neuromyths | "It's in his genes", a health or brain claim, anything that adapts under pressure |
| **Mathematics** (17) | Place value, zero and algebra (al-Khwarizmi); exponential growth, compounding, doubling time and the rule of 70; logarithms; exponential growth bias and the logistic limit; proof and counterexample; limits and countable versus uncountable infinity; Gödel's incompleteness; mean versus median, distributions, sampling, correlation, Simpson's paradox | Growth rates, averages, "it has been proven", a chart that seems to show a trend |
| **Technology and AI** (18) | The Turing machine and the universal machine; the halting problem; Big O and P versus NP; the bit, Shannon entropy and channel capacity; packet switching; latency versus bandwidth; Moore's law; the S-curve of adoption; Amara's law; Kranzberg's laws; symbolic AI versus machine learning, AI winters; large language models, the transformer and hallucination | A digital project, AI hype or fear, "this will change everything by next year" |

### Part 2 continued: society, belief and the good life

| Field (module) | Ideas | Reach for them when... |
|---|---|---|
| **Politics and the state** (19) | Machiavelli's realism, virtù and fortuna; Weber's state and three types of legitimacy; the social contract (Hobbes, Locke, Rousseau) and its critics; separation of powers, checks and balances; forms of democracy, liberal versus electoral; realism and liberalism between states; the Thucydides trap (contested); soft power; geography and power | Why a government acts as it does, legitimacy and reform, great-power rivalry |
| **Money and economic history** (20) | Functions of money; the barter story and its critics; money as credit, banks creating money; central banks and bank runs; inflation, the quantity equation, real interest, hyperinflation, inflation targeting; Smith's division of labour and invisible hand; Keynes's aggregate demand; Hayek's price signals; Schumpeter's creative destruction; gold, Bretton Woods, petrodollars; Dutch disease, the resource curse, sovereign wealth funds | Prices and budgets, oil revenue, "just print more money", a disruptive startup |
| **Language, art and culture** (21) | The arbitrary sign and sound symbolism; universal grammar; Sapir-Whorf and the evidence; language myths; writing systems and the alphabet's family tree; Arabic script, root and pattern, diglossia; linear perspective; Islamic geometric art and calligraphy; Impressionism and modernism; Feldman's four steps; consonance and maqam; Vitruvius and form follows function; the hero's journey; the narrative fallacy; the identifiable victim effect | Talking about Arabic, art, buildings or music; a pitch or campaign built on one moving story |
| **Meaning and belief** (22) | Families of belief traditions described fairly, Smart's dimensions; Kierkegaard, Sartre (existence precedes essence, bad faith), Camus (the absurd) and Frankl (the will to meaning); relationships and well-being, income and happiness, three kinds of well-being, the happiness pie myth; ethical lenses, the golden rule, ethical fading, the front-page test | Respectful talk about religion, purpose after a setback, an ethical grey zone at work |
| **Health and the body** (23) | The two-process model of sleep, sleep stages, chronic restriction, caffeine half-life, overstated sleep claims; the exercise dose-response curve, WHO guidelines, METs, fitness and strength, healthy-user bias; the limits of nutrition studies, relative versus absolute risk, the solid core, ultra-processed food, reading a diet claim; the acute stress response, allostatic load, job control, slow breathing, the evidence on mindfulness | A health headline, your own habits, a team's workload and stress |
| **Law and justice** (24) | Hammurabi, lex talionis and the publicity of law; Roman law and Justinian; sharia and fiqh, the sources of Islamic law, the schools, ijtihad, maqasid; common law, civil law and precedent; mixed systems and Kuwait's legal system; Magna Carta and the rule of law; rights; Rawls's veil of ignorance, Nozick's entitlement theory, desert | Contracts and disputes, fairness debates, "is this rule legitimate?", explaining Kuwait's legal system |`,
        },
        {
          kind: "timeline",
          title: "The cases used in this lesson",
          events: [
            { year: 1930, label: "Kuwait's pearl trade collapsing", detail: md`Approximate: Japanese cultured pearls and the Great Depression, through the 1930s.` },
            { year: 1938, label: "Munich agreement; oil found at Burgan" },
            { year: 1953, label: "Kuwait Investment Board set up in London" },
            { year: 1970, label: "Mahdavy describes the rentier state" },
            { year: 1983, label: "Diamond and Dybvig model the bank run" },
            { year: 1986, label: "Neustadt and May's Thinking in Time; oil price roughly halves" },
            { year: 2007, label: "Run on Northern Rock in Britain" },
          ],
          caption: "Seven anchors. You do not need the exact years in conversation; you need the order and what each case shows.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Richard Neustadt and Ernest May?",
          md: md`**Richard Neustadt** (1919 to 2003) was an American political scientist who worked on President Truman's White House staff and later advised President Kennedy; his *Presidential Power* (1960) became a classic. **Ernest May** (1928 to 2009) was a Harvard historian who, in *"Lessons" of the Past* (1973), showed how American leaders had reasoned from past wars when deciding on new ones: in Korea in 1950 and in Vietnam in the 1960s, the memory of the 1930s ("no more Munichs") shaped the choices. Together they taught a course at Harvard's Kennedy School for officials on using history in decisions, written up as *Thinking in Time: The Uses of History for Decision-Makers* (1986). It matters because their method was designed for exactly your setting: busy officials making decisions under pressure.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was Munich, and why is it the most used analogy?",
          md: md`In **September 1938**, at a conference in Munich, the leaders of Britain and France agreed that Hitler's Germany could take the Sudetenland, the German-speaking border region of Czechoslovakia, hoping this would satisfy him and avoid another world war (the policy called **appeasement**, module 13). In March 1939 Hitler seized the rest of Czechoslovakia, and in September 1939 the Second World War began. Since then "Munich" has stood for one lesson: giving in to an aggressor only encourages him. Leaders have used it many times, for example during the Suez crisis of 1956 and in 1990 about Iraq's invasion of Kuwait. Sometimes it fitted; sometimes it pushed leaders into wars that the analogy did not justify, which is why it is the textbook case for testing analogies.`,
        },
        {
          kind: "md",
          md: md`### Habit 1: test the historical analogy

- **Statement to memorise:** before you let a past case guide a decision, list what is **alike** and what is **different**, and separate what is **known**, **unclear** and **presumed**.
- **Origin:** Neustadt and May, *Thinking in Time* (1986), from case studies of American decisions; the political scientist Yuen Foong Khong's *Analogies at War* (1992) later traced in detail how the Korea and Munich analogies shaped the Vietnam decisions of 1965.
- **Why it holds:** an analogy imports a whole story, with its villains, stakes and ending, into the present in one word. That makes it persuasive (narrative transportation, lesson 1) and it hides the differences, which is where the prediction fails.
- **Evidence strength:** **practitioner guidance** supported by historical case studies, not a controlled experiment. It fits solid findings on availability (module 3) and on the value of a reference class (module 4): many past cases beat one vivid one.
- **Limits:** history never repeats exactly, but refusing all analogies throws away experience. The aim is to use several cases and say how they differ, not to stop comparing.
- **Example from your world:** a colleague says: "In 1986 oil prices roughly halved and stayed low for years (that year Saudi Arabia stopped cutting its own output to defend the price). Prices have fallen again, so plan for a decade of low prices." Alike: a supply-driven fall. Different: demand growth, the number of producers, the role of OPEC+ and shale, and Kuwait's savings. Verdict: a useful warning, not a forecast.
- **Non-example:** "Of fifty large plants like ours, how many finished on time?" That is a **reference class** (many cases, a base rate), not a single analogy.
- **Say it well:** "That's a useful comparison. What's different this time?"`,
        },
        {
          kind: "explain",
          prompt: "Why is 'this is another Munich' both persuasive and dangerous in a meeting?",
          answer: "It is persuasive because one word carries a whole story everyone knows, with a clear villain and a clear moral, so listeners are transported and stop counter-arguing. It is dangerous for the same reason: the story's ending is imported without checking whether today's situation has the same features (an aggressor with unlimited aims, a choice between giving in and resisting). If the differences are large, the analogy drives a decision that the facts do not support, which is why you list likenesses and differences before using it.",
        },
        {
          kind: "md",
          md: md`### Habit 2: mechanism or metaphor?

- **Statement to memorise:** when you borrow an idea from another field, check whether its actual **mechanism** works in the new setting, or whether it is only a **metaphor**: a picture that helps explain but cannot predict.
- **Origin:** not one author but a habit this track kept practising: Le Chatelier's principle is a law of chemistry and only a metaphor for organisations (module 7); a messy desk is a metaphor for entropy, not an example (module 15); "survival of the fittest" misapplied to societies became Social Darwinism (module 16); "quantum" in marketing usually means nothing quantum at all.
- **Why it holds:** words from physics and biology carry the authority of hard science. Used as metaphors, they borrow that authority without the evidence, and the listener cannot easily tell the difference.
- **Evidence strength:** a **principle of method**, like "all models are wrong" (lesson 2).
- **Limits:** metaphors are how people learn new things; a good one is a gift. The fault is presenting a metaphor as if it were a law that predicts.
- **Example from your world:** "Your inverters lose performance faster in Kuwait's heat" is **mechanism**: heat speeds up the physical and chemical ageing of components, and no paperwork reverses it. "Our department has high entropy" is **metaphor**: it may describe a feeling of disorder, but no law of physics forces it.
- **Say it well:** "Is that the actual mechanism here, or a way of picturing it?"`,
        },
        {
          kind: "explain",
          prompt: "Why is entropy a real mechanism for an ageing inverter but only a metaphor for a disorganised office?",
          answer: "In an inverter, the second law operates on the actual matter and energy: heat cycling, chemical reactions and wear are irreversible physical processes that run one way unless work is put in, so the law predicts steady degradation without maintenance. In an office, 'disorder' is a judgement about files and habits, not a count of the arrangements of matter or the spreading of energy. Nothing in thermodynamics predicts that the office must get messier, so the word adds colour but not prediction.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Four cross-field combinations, worked",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who were Diamond and Dybvig, and what was Northern Rock?",
          md: md`**Douglas Diamond** and **Philip Dybvig** are American economists who, in 1983, in the early-1980s years of very high interest rates when many American savings banks were under strain, published a short mathematical model of a **bank run**: a sound bank can fail simply because each depositor fears the others will withdraw first. They showed that deposit insurance or a lender of last resort can prevent it. In 2022 they shared the Nobel memorial prize in economics with Ben Bernanke. **Northern Rock** was a British mortgage bank. In September 2007, as the global financial crisis began, news that it had asked the Bank of England for emergency support produced queues outside its branches, the first run on a British bank since the nineteenth century; the queues ended when the government guaranteed its deposits.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Money plus game theory: why a healthy bank can suffer a run",
          given: md`Illustrative toy bank. **100 depositors** each hold **KWD 1,000**. Total deposits are KWD 100,000: the bank keeps 10 % as cash (KWD 10,000) and has lent the other KWD 90,000 in long-term loans. If everyone waits, the loans mature and each depositor receives **KWD 1,050**. If the bank must sell its loans in a hurry, they fetch only **half** their value. Anyone who withdraws while the cash lasts gets KWD 1,000; anyone who waits while everyone else runs gets nothing.`,
          steps: [
            { md: md`Suppose everyone else waits. You can wait (KWD 1,050) or withdraw now (KWD 1,000, from the cash). How much more does waiting pay?` },
            { md: md`$1{,}050 - 1{,}000 = 50$: if others wait, waiting is your best move.`, hidden: true, check: { prompt: "Extra pay from waiting when others wait (KWD)", answer: 50, unit: "KWD", tolerance: { abs: 0.5 } } },
            { md: md`Now suppose everyone runs. The bank has its cash plus the fire-sale value of the loans: $10{,}000 + 90{,}000 \times 0.5$. Shared equally among 100 depositors, how much does each get?` },
            { md: md`$(10{,}000 + 45{,}000)/100 = 550$: each depositor gets back only **KWD 550** of the 1,000 deposited.`, hidden: true, check: { prompt: "Pay-out per depositor if everyone runs (KWD)", answer: 550, unit: "KWD", tolerance: { abs: 1 } } },
            { md: md`So if others run, running gets you something and waiting gets you nothing: running is your best move. There are **two equilibria**, all wait or all run, and which one happens depends on what each depositor expects the others to do. Now the central bank guarantees every deposit up to KWD 1,000. If others run, what is the least a waiting depositor now receives?` },
            { md: md`**KWD 1,000**, whatever the others do. Waiting is now never worse than running, so nobody needs to run, and a believed guarantee may never have to be paid.`, hidden: true, check: { prompt: "Least a waiting depositor receives with the guarantee (KWD)", answer: 1000, unit: "KWD", tolerance: { abs: 0.5 } } },
          ],
          result: md`Money (module 20) supplies the mechanism: a bank holds only a fraction of deposits as cash. Game theory (module 6) supplies the structure: a coordination game like the stag hunt, with a good and a bad equilibrium. Together they explain why runs start on rumours and why a **credible** guarantee stops them. The same shape appears wherever shared confidence matters: a contractor whose suppliers all demand cash at once, or a project team that starts leaving because others are.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who proposed the rentier state, and what happened to Kuwait's pearls?",
          md: md`The idea of the **rentier state** comes from the Iranian economist **Hossein Mahdavy**, who in 1970 described how oil money let Iran's government under the Shah grow without taxing its people. In 1987, during the oil price slump of the mid-1980s, the Egyptian economist **Hazem Beblawi** (later briefly Egypt's prime minister) and the Italian economist **Giacomo Luciani** developed it in *The Rentier State*. Kuwait's own story (module 14) is the background: until the 1930s the economy rested on **pearl diving** and sea trade; cultured pearls, perfected in Japan, and the Great Depression collapsed the trade within about a decade. Oil was found at **Burgan in 1938** and exported from 1946, and in 1953 Kuwait set up an investment board in London to save part of the revenue abroad.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Entropy plus stocks and flows: 'nothing has broken, so cut maintenance'",
          given: md`Illustrative. Budgets are tight. A senior official proposes cutting the O&M budget of a five-year-old PV plant by half for the next three years: "Nothing has broken, the output is fine, so we are clearly over-maintaining."`,
          steps: [
            { md: md`**Classify.** Nobody reacts to the decision (the equipment does not negotiate) and it unfolds over time: the systems cell of the 2x2 (lesson 2). Candidate ideas: stocks and flows and delays (module 7), the seen and the unseen (module 1), and from physics the second law (module 15).` },
            { md: md`**Check the physics is mechanism, not metaphor.** Heat cycling, corrosion of connectors, dust abrasion and the ageing of electronic components are irreversible processes that run one way on their own; only work (cleaning, tightening, replacing parts) holds them back. So "the plant will degrade without maintenance" is a physical prediction, not a figure of speech.` },
            { md: md`**Draw the stock and flows.** The stock is the plant's **condition**. The outflow is degradation, continuous and faster in summer heat. The inflow is maintenance. Halving the inflow does not show up at once, because the stock is large: the first year looks fine.` },
            { md: md`**Add the delay and the unseen.** "Nothing has broken" is evidence that maintenance has been working, not that it is unnecessary (the same logic as the safety walk in the module exam). The saving is seen this year; the failures are unseen until years two and three, when they cost more than the saving and arrive in summer, when output matters most.` },
            { md: md`**Say it, story first, with a proposal.** "I agree we should not spend a fils more than we need. The reason nothing has broken may be the maintenance itself: heat and dust wear these plants down every day, and the damage only shows a year or two later. Could we cut the low-risk items, like the cleaning frequency outside dust season, keep the inverter and connection checks, and track two condition indicators each quarter so we see early if we cut too far?"` },
          ],
          result: md`Physics says the outflow is real and relentless; systems thinking says why cutting the inflow looks free at first. Neither name was needed. The combination turns a budget argument into a targeted, testable proposal.`,
        },
        {
          kind: "md",
          md: md`### The other two combinations in one paragraph each

**History plus incentives (rentier state).** Ask who pays whom. A government funded mainly by oil sold abroad, rather than by taxes, can offer jobs, subsidies and services, and theory predicts citizens will then ask less of it. History tests the prediction: Kuwait has had an elected National Assembly with real powers since 1963, and merchants pressed for an elected council in 1938, before any oil revenue arrived, so the strong version fails here while the weaker one (a large public payroll, cheap electricity) fits. Use it to explain a subsidy debate without taking sides: "the price of electricity is also part of a social bargain".

**Exponential growth plus S-curves plus Amara's law.** A new technology's share grows by a percentage each year (module 17), so early years look slow and later years explosive; then it bends toward a ceiling (module 18). Amara's law describes how people react: too much excitement about next year, too little about the next decade. With the rule of 70, a share growing 35 % a year doubles in about $70/35 = 2$ years. Ask two questions of any forecast: what is the growth rate, and where is the ceiling?`,
        },
      ],
    },
    {
      layer: "field",
      title: "Using knowledge well in the diwaniya and the ministry",
      blocks: [
        {
          kind: "md",
          md: md`### Say it well: one sentence per combination

| Combination | A natural sentence |
|---|---|
| History + incentives | "Part of this is history and part is incentives: who pays for what has shaped how people expect the state to behave." |
| Entropy + stocks and flows | "Heat and dust wear the plant down every day; maintenance is what keeps the level up, and cuts show up a year later." |
| Money + game theory | "This is a confidence problem: if everyone acts on the rumour, it comes true. The fix is a guarantee people believe." |
| Growth + S-curve + Amara | "It will be slower than the excited people say next year, and bigger than the sceptics say in ten." |
| Historical analogy | "That's a useful comparison. What's different this time?" |
| Metaphor check | "Is that the actual mechanism, or a way of picturing it?" |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong with knowledge in conversation",
          md: md`- **History as destiny.** "It happened before, so it will happen again" skips the differences. One case is a warning, not a forecast.
- **Borrowed authority.** Physics and biology words used as metaphors sound rigorous and predict nothing. Say "picture it as..." when it is a picture.
- **Trivia instead of judgement.** Dates and names impress for a moment; the cause, the mechanism and what it means for the decision are what people remember.
- **Taking sides by accident.** History, religion and politics are where a careless phrase offends. Describe the main views fairly, as modules 13, 14 and 22 do, and say which facts are agreed.
- **The single-field answer.** A physics answer to a budget question, or a history answer to an engineering one, misses half the picture. Ask which other field covers the blind spot.`,
        },
        { kind: "scenario", scenario: "pl11-s4" },
        { kind: "scenario", scenario: "pl11-s5" },
        {
          kind: "question",
          question: {
            id: "pl11-l04-p1",
            type: "short",
            prompt: md`At a family gathering, a relative says: "Electric cars and solar are growing so fast that in five years nobody will need our oil, just like the pearls. We should panic." Write what you would say in about 120 to 180 words. Combine **one idea from a knowledge module** (history, money, technology) with **one thinking tool**, test the analogy fairly, keep the tone warm, and end with a question or a hopeful, accurate point.`,
            rubric: [
              "Starts by acknowledging the worry and what is right in it (the pearl collapse was real and fast; the energy transition is real).",
              "Tests the pearl analogy with at least one likeness and at least one difference (for example oil's many uses and slow fleet turnover, Kuwait's savings abroad).",
              "Uses a growth idea correctly: fast growth from a small base follows an S-curve toward a ceiling; Amara's law (short run overestimated, long run underestimated) or doubling time.",
              "Avoids both panic and denial; no invented statistics; uncertainty stated honestly.",
              "Story first, names light or absent; warm register suited to family; ends with a question or an accurate hopeful point.",
            ],
            modelAnswer: md`"You're right to think about it: our grandparents saw the pearl trade disappear within a few years, and nobody expected it. There is something similar now, because a new technology is replacing the old product.

But some things are different. Pearls were a luxury with one use and a direct substitute. Oil is still in most of the world's transport, in plastics and in power plants, and cars last many years, so even if every new car sold were electric, the roads would take a long time to change. Fast growth also slows as it fills the market; it doesn't stay steep forever.

So I'd say: slower than the excited headlines next year, bigger than most people think over twenty years. And unlike in the 1930s, Kuwait has savings invested abroad. The real question is what we build with the time we have. What do you think we should be learning now?"`,
            explanation: md`The model answer tests the analogy (likenesses and differences), uses the S-curve and Amara's law without naming them, adds history (the pearl collapse, the sovereign fund) and keeps the tone right for family.`,
            concepts: ["pl11.historical-analogy", "pl11.cross-field-combination", "pl11.wider-map"],
            difficulty: 3,
          },
        },
        { kind: "xref", to: "pl13-l03", note: "Appeasement and Munich: the real story behind the most used analogy." },
        { kind: "xref", to: "pl14-l05", note: "Kuwait from pearls to the oil state, and the rentier state with its limits." },
        { kind: "xref", to: "pl15-l02", note: "Entropy, the second law and where entropy is only a metaphor." },
        { kind: "xref", to: "pl07-l01", note: "Stocks, flows and delays, for the maintenance example." },
        { kind: "xref", to: "pl20-l01", note: "Banks, central banks and bank runs." },
        { kind: "xref", to: "pl06-l02", note: "The stag hunt and coordination games." },
        { kind: "xref", to: "pl17-l02", note: "Exponential growth, the rule of 70 and the logistic limit." },
        { kind: "xref", to: "pl18-l03", note: "S-curves of adoption and Amara's law." },
        { kind: "xref", to: "pl20-l04", note: "Sovereign wealth funds, Dutch disease and the resource curse." },
        { kind: "xref", to: "pl04-l02", note: "Reference-class forecasting: many cases instead of one analogy." },
        { kind: "sources", refs: ["pl11-r11"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl11-s4",
      title: "Pearls, oil and a diwaniya forecast",
      context: md`A Thursday diwaniya. An older guest says: "Kuwait lived on pearls, and the pearls died in a few years. Oil will die the same way. Electric cars will finish it in five years. History repeats." The younger men turn to you, the one who works in energy.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The guest is respected, and the worry behind his words is real.`,
          choices: [
            { text: "\"That's a false analogy. Oil and pearls are completely different.\"", score: 2, feedback: "A blunt correction of an elder, and it throws away what is true in his comparison: a single export that a new technology can replace." },
            { text: "\"You're right that it happened fast with the pearls, our grandparents lived through it. Some things are alike: one main export and a new technology replacing it. Some are different: oil is in transport, plastics and power, cars last many years, and Kuwait now has savings abroad. So the worry is right; the five years may not be.\"", next: "n2", score: 10, feedback: "Respectful agreement first, then the likenesses-and-differences test out loud. No names, and the room learns something." },
            { text: "\"Yes, five years and it's over.\"", next: "n2", score: 1, feedback: "Agreeing to be polite spreads a forecast you know is unlikely; you can respect him and still add the differences." },
          ],
        },
        n2: {
          md: md`A younger cousin adds: "But my friend says electric cars are growing 50 % a year. Keep doubling and in five years every car is electric!"`,
          choices: [
            { text: "\"Growth like that doesn't last forever: it slows as it fills the market, like an S. And the cars on the road change slowly, because people keep a car for many years. So less change than he thinks in five years, and probably more than most people think in twenty.\"", score: 10, feedback: "S-curve, the slow turnover of the car fleet (a stock that changes slowly) and Amara's law in plain words. Accurate and honest about uncertainty." },
            { text: "\"Exponential growth always continues; he's right.\"", score: 1, feedback: "Projects the steep part of an S-curve. No real market supports a constant 50 % a year for long." },
            { text: "\"Electric cars are a fad.\"", score: 2, feedback: "Too far the other way: adoption is real and growing. The error is the timing, not the direction." },
          ],
        },
      },
      concepts: ["pl11.historical-analogy", "pl11.cross-field-combination"],
    },
    {
      id: "pl11-s5",
      title: "The rumour about the contractor's cash",
      dayInLife: true,
      context: md`Illustrative. In a steering meeting, a colleague says he has heard that the main EPC contractor on a PV plant is short of cash. Two subcontractors have already asked for payment upfront, and one supplier has paused a delivery. The director turns to you: "Should we start preparing to terminate?"`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The room is uneasy. Nobody has seen the contractor's accounts.`,
          choices: [
            { text: "\"Better safe: let's warn the other subcontractors so they can protect themselves.\"", score: 1, feedback: "Spreading the rumour can make it true, exactly like a bank run: if everyone demands cash at once, even a healthy contractor runs short." },
            { text: "\"Before we act, can we check the facts? A cash rumour can make itself true: if every supplier demands cash upfront at once, even a healthy contractor runs short. Let's ask for his cash-flow position and his bank's confirmation this week, and make sure our own certified invoices are paid on time.\"", next: "n2", score: 10, feedback: "The bank-run mechanism applied to a contractor (money plus game theory), with a verification step and an action that supports the good equilibrium." },
            { text: "\"Ignore it. It's gossip.\"", next: "n2", score: 4, feedback: "Contractors do sometimes fail; the base rate is not zero. Check quickly rather than dismiss." },
          ],
        },
        n2: {
          md: md`The contractor's figures show a real but temporary gap: a large payment from another client is two months late. The director asks what you propose.`,
          choices: [
            { text: "\"Terminate now and re-tender.\"", score: 3, feedback: "Switching costs are large: a re-tender could cost months and may push a solvent contractor into failure. Termination is the fallback, not the first move." },
            { text: "\"Keep paying certified work promptly, agree a short recovery plan with milestones verified on site, and keep our contractual step-in rights ready if the milestones slip.\"", score: 10, feedback: "Supports confidence (the good equilibrium) without betting blind: verification and a credible fallback, as in the deposit-guarantee logic." },
            { text: "\"Advance him a large payment against future work.\"", score: 4, feedback: "Moves his risk onto the ministry and may break procurement rules; a guarantee works only when it is credible and its cost is controlled." },
          ],
        },
      },
      concepts: ["pl11.cross-field-combination", "pl11.integrated-use"],
    },
  ],
  quiz: [
    {
      id: "pl11-l04-q1",
      type: "mcq",
      prompt: "What do Neustadt and May recommend before letting a historical analogy guide a decision?",
      options: [
        "Avoid all historical comparisons.",
        "List the likenesses and the differences between the past case and now, and separate what is known, unclear and presumed.",
        "Use the most famous analogy, because people understand it fastest.",
        "Find an expert historian to confirm the analogy.",
      ],
      answer: 1,
      explanation: md`*Thinking in Time* (1986) does not ban analogies; it tests them. The differences are where the prediction fails.`,
      concepts: ["pl11.historical-analogy"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl11-l04-q2",
      type: "decision",
      prompt: md`In a meeting about a tough contract negotiation, a colleague says: "Giving this contractor any concession is Munich all over again." What do you say?`,
      options: [
        { text: "\"That's a terrible comparison; nobody here is Hitler.\"", score: 0.2, feedback: "True, but it shames the colleague and ignores the real point he is making about precedent." },
        { text: "\"I see the worry: one concession can invite more. What's different is that this is a repeated commercial relationship with a contract and courts behind it. Could we trade the concession for something specific, so it doesn't set a pattern?\"", score: 1, feedback: "Keeps the useful part of the analogy (precedent), names the key difference, and turns it into a proposal." },
        { text: "Agree and refuse any concession.", score: 0.3, feedback: "Lets one vivid analogy decide without checking whether the situation is alike." },
      ],
      explanation: md`Likenesses (concessions can invite more demands) and differences (repeated game, enforceable contract) together give a better decision than the analogy alone.`,
      concepts: ["pl11.historical-analogy", "pl11.cross-field-combination"],
      difficulty: 2,
    },
    {
      id: "pl11-l04-q3",
      type: "mcq",
      prompt: "Which statement uses entropy as a metaphor rather than as a physical mechanism?",
      options: [
        "A heat engine working between 180 °C and 45 °C cannot beat the Carnot limit.",
        "Inverters age faster in sustained heat unless they are maintained.",
        "Our department's filing system has high entropy since the reorganisation.",
        "A fridge can make ice only by dumping more heat into the kitchen.",
      ],
      answer: 2,
      explanation: md`The filing system's "disorder" is a judgement about habits, not the spreading of energy or the arrangements of matter. The other three are real thermodynamics.`,
      concepts: ["pl11.metaphor-vs-mechanism"],
      difficulty: 1,
    },
    {
      id: "pl11-l04-q4",
      type: "numeric",
      prompt: md`Solar capacity in a market is growing at about 35 % a year. Using the rule of 70, roughly how many years does it take to double?`,
      answer: 2,
      tolerance: { abs: 0.1 },
      unit: "years",
      explanation: md`$70/35 = 2$ years. Combined with an S-curve, the next question is where the ceiling is, because that rate cannot last.`,
      concepts: ["pl11.cross-field-combination"],
      difficulty: 1,
    },
    {
      id: "pl11-l04-q5",
      type: "multi",
      prompt: "Which statements about bank runs are accurate? (Select all that apply.)",
      options: [
        "A run is a coordination game with two equilibria: everyone waits, or everyone runs.",
        "A guarantee that depositors believe can stop a run and may never have to be paid out.",
        "Runs only happen to banks whose loans are already bad.",
        "The 2007 run on Northern Rock was the first run on a British bank since the nineteenth century.",
      ],
      answer: [0, 1, 3],
      explanation: md`Diamond and Dybvig (1983) showed that a sound bank can suffer a run because each depositor fears the others will go first.`,
      concepts: ["pl11.cross-field-combination"],
      difficulty: 2,
    },
    {
      id: "pl11-l04-q6",
      type: "mcq",
      prompt: "A director proposes halving maintenance on an ageing plant because 'nothing has broken'. Which pair of ideas answers him best?",
      options: [
        "Janet's law and the peak-end rule",
        "The second law (real degradation) with stocks, flows and delays",
        "The Overton window and social proof",
        "Hyperinflation and the quantity equation",
      ],
      answer: 1,
      explanation: md`Physics says the degradation is real and continuous; systems thinking says why a cut looks free until the delay runs out.`,
      concepts: ["pl11.cross-field-combination", "pl11.metaphor-vs-mechanism"],
      difficulty: 1,
    },
    {
      id: "pl11-l04-q7",
      type: "mcq",
      prompt: "Someone asks which module of the wider map to reach for when a friend claims a new diet 'cuts cancer risk by half'. Which is best?",
      options: [
        "Health (relative versus absolute risk), with science and evidence (correlation and confounders)",
        "Law and justice (precedent)",
        "Physics (relativity)",
        "Language and culture (diglossia)",
      ],
      answer: 0,
      explanation: md`"Half" is usually a relative risk; the absolute change may be tiny, and diet studies are mostly observational, so confounders matter.`,
      concepts: ["pl11.wider-map"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl11-l04-f1", front: "What do the knowledge modules (history, science, money, law) give the thinking tools?", back: "Real cases and mechanisms to reason about.", concepts: ["pl11.wider-map"] },
    { id: "pl11-l04-f2", front: "Neustadt and May's test for a historical analogy", back: "List the likenesses and the differences between then and now before letting it guide a decision.", concepts: ["pl11.historical-analogy"] },
    { id: "pl11-l04-f3", front: "Thinking in Time: The Uses of History for Decision-Makers: who wrote it, and when?", back: "Richard Neustadt and Ernest May, 1986.", concepts: ["pl11.historical-analogy"] },
    { id: "pl11-l04-f4", front: "Historical analogy: when does it mislead?", back: "When one vivid case is treated as proof and its differences from today are ignored.", concepts: ["pl11.historical-analogy"] },
    { id: "pl11-l04-f5", front: "Single historical analogy vs reference class: what is the difference?", back: "An analogy uses one vivid case; a reference class uses many similar cases to give a base rate.", concepts: ["pl11.historical-analogy"] },
    { id: "pl11-l04-f6", front: "Metaphor versus mechanism: the question to ask of a borrowed science idea", back: "Is that the actual mechanism at work here, or only a way of picturing it?", concepts: ["pl11.metaphor-vs-mechanism"] },
    { id: "pl11-l04-f7", front: "'Our office has high entropy': mechanism or metaphor?", back: "Metaphor: thermodynamic entropy concerns energy and arrangements of matter, not untidiness.", concepts: ["pl11.metaphor-vs-mechanism"] },
    { id: "pl11-l04-f8", front: "Entropy plus stocks and flows: why does cutting maintenance look free at first?", back: "The plant's condition is a large stock that drains slowly; the failures arrive after a delay.", concepts: ["pl11.cross-field-combination"] },
    { id: "pl11-l04-f9", front: "Bank run as a game: why are there two equilibria?", back: "If others wait, waiting pays more; if others run, running is the only way to get anything back.", concepts: ["pl11.cross-field-combination"] },
    { id: "pl11-l04-f10", front: "Who modelled the self-fulfilling bank run, and when?", back: "Douglas Diamond and Philip Dybvig, 1983 (Nobel memorial prize, 2022).", concepts: ["pl11.cross-field-combination"] },
    { id: "pl11-l04-f11", front: "History plus incentives: the first question to ask about a state's politics", back: "Who pays whom: does the money come from taxes or from rents such as oil?", concepts: ["pl11.cross-field-combination"] },
    { id: "pl11-l04-f12", front: "Growth curves plus Amara's law: what does a straight-line forecast of a new technology get wrong?", back: "It misses the S-curve: too high for the next year or two, too low for the decade, and no ceiling.", concepts: ["pl11.cross-field-combination"] },
    { id: "pl11-l04-f13", front: "At the ministry, someone says 'nothing has broken, so cut maintenance'. What is the one-line answer?", back: "Nothing has broken partly because of the maintenance: heat and wear act every day and show up after a delay.", concepts: ["pl11.cross-field-combination", "pl11.metaphor-vs-mechanism"] },
  ],
};

export default lesson;
