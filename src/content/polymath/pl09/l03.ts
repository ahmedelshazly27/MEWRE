import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl09-l03",
  title: "Groups, status and expectations: Dunbar, Matthew, Pygmalion and Maslow",
  summary:
    "Four famous ideas about people in groups: Dunbar's number (how many relationships we can keep, and why the number is debated), the Matthew effect (advantage compounds), the Pygmalion and Golem effects (expectations shape performance, less than the legend says) and Maslow's hierarchy of needs (a good vocabulary with weak evidence for the strict pyramid).",
  minutes: 50,
  takeaway:
    "Close relationships are limited, early advantage compounds, expectations nudge performance and unmet basic needs come first; quote 150, Pygmalion and Maslow's pyramid only with their caveats.",
  apply:
    "This week, write down privately what you expect each person on your team (or one colleague you rely on) can achieve in six months, ignoring any label you inherited, and give one of them a stretch task with a date and a feedback slot.",
  objectives: [
    "You can state each idea, its origin and its evidence strength, including the main critique.",
    "You can compute Dunbar's regression estimate and show how sensitive it is to its input.",
    "You can model the Matthew effect with preferential attachment and explain why absolute gaps widen.",
    "You can use expectations deliberately with a team, and describe Maslow without overstating it.",
  ],
  concepts: [
    { id: "pl09.dunbar", name: "Dunbar's number", description: "About 150: the number of stable, meaningful relationships a person can maintain, extrapolated by Robin Dunbar from the primate relationship between neocortex size and group size; nested layers of about 5, 15, 50, 150, 500, 1,500. Its precision is disputed.", competency: "pl-society", related: ["pl09.matthew"] },
    { id: "pl09.matthew", name: "Matthew effect", description: "Robert Merton (1968): eminent scientists get more credit than unknown ones for similar work; more broadly, cumulative advantage, where early advantage attracts more advantage.", competency: "pl-society", related: ["pl09.dunbar", "pl09.pygmalion-golem"] },
    { id: "pl09.pygmalion-golem", name: "Pygmalion and Golem effects", description: "Higher expectations from teachers or managers can raise performance (Pygmalion; Rosenthal and Jacobson 1968) and low expectations can lower it (Golem; Babad, Inbar and Rosenthal 1982); real but usually small effects.", competency: "pl-society", related: ["pl09.matthew"] },
    { id: "pl09.maslow", name: "Maslow's hierarchy of needs", description: "Maslow (1943): physiological, safety, love and belonging, esteem, self-actualisation, with lower needs usually more pressing; the strict ordering and the pyramid drawing are not well supported.", competency: "pl-society", related: ["pl09.pygmalion-golem"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four ideas about status and groups, with their evidence",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You will lead teams, manage contractors and build a network that has to carry two careers at once (the ministry and your ventures). These four ideas answer practical questions: how many people can I really keep close, why do early wins matter so much, how do my expectations change my team's performance, and what actually motivates people. They are also among the most quoted, and most misquoted, ideas in any meeting.`,
        },
        {
          kind: "timeline",
          title: "Groups, status and expectations: the key dates",
          events: [
            { year: 1943, label: "Maslow's theory of motivation", detail: "The hierarchy of needs, in the middle of the Second World War." },
            { year: 1948, label: "Merton names the self-fulfilling prophecy", detail: "A false belief that makes itself come true." },
            { year: 1963, label: "Rosenthal's 'maze-bright' rats", detail: "Researchers' expectations shape their results." },
            { year: 1968, label: "Matthew effect and Pygmalion in the Classroom", detail: "Merton in Science; Rosenthal and Jacobson's school study." },
            { year: 1982, label: "The Golem effect named", detail: "Low expectations can lower performance." },
            { year: 1993, label: "Dunbar's number", detail: "Primate brains extrapolated to about 150 humans." },
            { year: 1999, label: "Preferential attachment", detail: "Barabási and Albert explain the rich-get-richer web." },
            { year: 2011, label: "Tay and Diener test Maslow", detail: "123 countries: needs universal, order not strict." },
            { year: 2021, label: "Dunbar's number challenged", detail: "Lindenfors and colleagues: the data cannot fix one number." },
          ],
          caption: "Most of these ideas were born between the 1940s and 1990s, and most have been corrected since: always quote the later evidence too.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Robin Dunbar, and who are the Hutterites?",
          md: md`**Robin Dunbar** (born 1947) is a British anthropologist and evolutionary psychologist who spent much of his career at the **University of Oxford**. He began by studying monkeys in the wild in Africa and was struck by how much time primates spend **grooming** each other: it is how they keep alliances. In the early 1990s he asked why primates, and humans most of all, have such large brains, and answered: to manage social life. To test his number he looked for human groups of about 150. Three appear in the lesson. The **Hutterites** are a Christian farming community, with roots in sixteenth-century central Europe, who now live in shared colonies in Canada and the United States and traditionally split a colony when it grows too large. The **Neolithic** ("New Stone Age") is the period when people first settled in farming villages, beginning roughly 11,000 to 12,000 years ago in the Fertile Crescent (today's Iraq, Syria and south-east Turkey). And in Britain, sending Christmas cards is a yearly ritual, so the list of people you send cards to is a rough map of your active network. **W. L. Gore** is the American company that makes Gore-Tex waterproof fabric.`,
        },
        {
          kind: "md",
          md: md`### 1. Dunbar's number

| | |
|---|---|
| **Statement** | A person can maintain about **150** stable relationships (people you know and would greet if you met them unexpectedly), in nested layers of about 5, 15, 50, 150, 500 and 1,500. |
| **Origin** | **Robin Dunbar**, British anthropologist and evolutionary psychologist. In 1992 (Journal of Human Evolution) he showed that, across primates, group size rises with the **neocortex ratio** (neocortex volume divided by the rest of the brain). In 1993 (Behavioral and Brain Sciences) he extrapolated to humans and obtained about 148. The layers, each about three times the previous, come from later work with colleagues (Zhou, Sornette, Hill and Dunbar, 2005). |
| **Why it holds** | The **social brain hypothesis**: keeping track of who is allied with whom takes cognitive capacity, and relationships need time (grooming in primates; conversation, Dunbar argues, in humans). Both brain and time are limited. |
| **Evidence** | **Contested.** Supporting: group sizes near 150 in Hutterite colonies, Neolithic villages, army companies, and Christmas card networks (Hill and Dunbar, 2003). Against: **Lindenfors, Wartel and Lind (2021)** re-ran the primate analysis with modern phylogenetic methods and found confidence intervals so wide (from a handful of people to several hundred) that no single number can be specified. Dunbar and colleagues replied defending the approach. The **layers** pattern has more support than the precise 150. |
| **Limits** | Differs a lot between people (introverts and extroverts, rural and urban). Online "friends" are not the same as maintained relationships. Organisations can exceed 150 with structure (teams, hierarchy), so it is not a hard ceiling. |
| **Example** | Many companies, including the outdoor-wear maker W. L. Gore, have been described as keeping sites at around 150 people so that everyone knows everyone. |
| **Say it well** | "There is a reason the diwaniya feels like the right size: Dunbar would say we can only really keep up with about a hundred and fifty people, though the exact number is argued about." |`,
        },
        { kind: "equation", formula: "pl09-dunbar-regression" },
        {
          kind: "chart",
          chart: "bar",
          title: "Dunbar's nested layers (approximate, each about 3 times the previous)",
          xKey: "layer",
          yLabel: "People",
          series: [{ key: "size", label: "Typical size" }],
          data: [
            { layer: "Support clique", size: 5 },
            { layer: "Sympathy group", size: 15 },
            { layer: "Close friends", size: 50 },
            { layer: "Friends (active network)", size: 150 },
            { layer: "Acquaintances", size: 500 },
            { layer: "Faces you can name", size: 1500 },
          ],
          caption: "Approximate layer sizes from Dunbar and colleagues. Individuals vary widely; the scaling ratio of about 3 is better supported than any single number.",
        },
        {
          kind: "explain",
          prompt: "Why does the social brain hypothesis predict a limit on the number of relationships, and why do critics accept the limit but doubt the figure of 150?",
          answer: "Keeping a relationship alive costs two scarce things: brain capacity to track who is allied with whom, and time to keep in touch (grooming in primates, conversation in humans). Both are limited, so the number of relationships must be limited too. But the figure of 150 comes from extrapolating a line fitted to other primates, and small changes in the inputs or the statistical method move the answer from a handful to several hundred. So the idea of a limit, and of nested layers, is reasonable, while the precise number is not something the data can pin down.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Robert Merton, and what is the Gospel of Matthew?",
          md: md`**Robert K. Merton** (1910 to 2003) was born Meyer Schkolnick in Philadelphia, the son of poor Jewish immigrants from Eastern Europe, and changed his name as a young man. He taught at **Columbia University** in New York for most of his career and became one of the most influential sociologists of the twentieth century: he founded the **sociology of science** (how scientists actually work, compete and reward each other) and coined phrases now used everywhere, including **self-fulfilling prophecy** (1948) and **role model**. **Harriet Zuckerman**, his student and later his wife, interviewed American Nobel prize winners for her research on the scientific elite. The **Gospel of Matthew** is the first of the four Gospels of the Christian New Testament, accounts of the life of Jesus (known in Islam as the Prophet Isa), written in Greek in the first century CE. The verse Merton borrowed ends the parable of the talents, in which servants who invested their master's money are given more, and the one who buried it loses even what he had. The physicists **Albert-László Barabási** and **Réka Albert**, working in 1999 on the young World Wide Web, found the same rich-get-richer pattern in links between web pages.`,
        },
        {
          kind: "md",
          md: md`### 2. The Matthew effect

| | |
|---|---|
| **Statement** | Advantage attracts advantage: those who already have recognition, resources or status get more of it for the same effort. |
| **Origin** | **Robert K. Merton**, "The Matthew Effect in Science", *Science*, 1968. Named after the Gospel of Matthew (25:29): "For unto every one that hath shall be given, and he shall have abundance: but from him that hath not shall be taken away even that which he hath." Based partly on Harriet Zuckerman's interviews with Nobel laureates, who described receiving more credit than lesser-known co-authors for joint work. |
| **Why it holds** | **Cumulative advantage**: visibility brings readers, readers bring citations, citations bring funding and students, which bring more work. Attention is scarce, so people use reputation as a shortcut (a halo effect). In networks this is **preferential attachment**: new links go to nodes that already have many (Barabási and Albert, 1999). |
| **Evidence** | **Solid** for credit and citations in science and for many networks (followers, wealth, city sizes show heavy-tailed distributions). Keith Stanovich (1986) applied the term to reading ("the rich get richer" in early literacy), where later longitudinal evidence is mixed. |
| **Limits** | Not destiny: quality, luck and policy (blind review, open tenders, scholarships) can break the loop. Preferential attachment explains part of inequality, not all of it. |
| **Example** | A startup that gets into a famous accelerator attracts investors partly because of the label, which brings more resources, which makes it more likely to succeed, which adds to the accelerator's reputation. |
| **Say it well** | "Early wins compound: it is the Matthew effect. So the first pilot matters far more than its size suggests." |`,
        },
        { kind: "equation", formula: "pl09-preferential-attachment" },
        {
          kind: "explain",
          prompt: "Under pure preferential attachment, every node keeps the same share of new links as it already has of old ones. Why, then, do people say that the rich get richer?",
          answer: "Because a fixed share of a growing total is a growing absolute amount. A node with 90% of the links gets 90% of each new batch, so its lead in absolute terms widens every round even though the ratio between nodes stays the same. In money, followers or citations, what people feel and use is often the absolute gap: the leader can afford more, be seen more and attract more. Any extra advantage, such as reputation acting as a halo, makes attachment stronger than proportional and the shares themselves start to diverge.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Where do the names Pygmalion, Galatea and Golem come from?",
          md: md`All three are old stories of a figure brought to life. In a Greek myth retold by the Roman poet **Ovid** in his *Metamorphoses* (about 8 CE), **Pygmalion**, a sculptor on the island of Cyprus, carves a statue of a woman so beautiful that he falls in love with it, and the goddess of love brings it to life. Later writers named the statue **Galatea**. In 1913 the Irish playwright **George Bernard Shaw** turned the myth into the play *Pygmalion*, in which a London professor of speech bets that he can pass off a poor flower seller as a duchess by changing how she speaks; it later became the musical and film *My Fair Lady*. The **Golem** comes from Jewish folklore: a figure of clay brought to life to serve and protect, which in the best-known legend, set in sixteenth-century Prague, grows out of control and becomes destructive. So the names fit: expectations can create a better person (Pygmalion), you can create a better self (Galatea), or low expectations can create something harmful (Golem).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Rosenthal and Jacobson, and why did their study matter so much in 1968?",
          md: md`**Robert Rosenthal** (born 1933) was born in Germany to a Jewish family that left Nazi Germany when he was a child and settled in the United States; he became a psychologist and taught for decades at **Harvard**. His early work showed something embarrassing for science: researchers' expectations can quietly shape their own results (the rats study). **Lenore Jacobson** was the principal of an elementary school in South San Francisco serving mainly lower-income families, who wrote to him offering her school for a test. America in the 1960s was in the middle of the **civil rights movement**, and there was a heated public argument about why children from poor and minority families did worse at school: was it their ability, their homes, or teachers who expected little of them? *Pygmalion in the Classroom* seemed to give a dramatic answer, so it spread far beyond psychology into newspapers and education policy. That is exactly why its weaknesses, raised by critics such as the measurement expert Robert Thorndike, matter. Later, the Israeli psychologist **Dov Eden** tested the idea in the training courses of the **Israel Defense Forces**, Israel's army, in which most young Israelis serve.`,
        },
        {
          kind: "md",
          md: md`### 3. The Pygmalion and Golem effects

| | |
|---|---|
| **Statement** | **Pygmalion:** higher expectations from a teacher or manager can lead to higher performance. **Golem:** low expectations can lead to lower performance. Both are self-fulfilling prophecies (a term Merton coined in 1948). |
| **Origin** | **Robert Rosenthal and Lenore Jacobson**, *Pygmalion in the Classroom* (1968). At an elementary school in California, teachers were told that about 20% of pupils, actually chosen at random, were "intellectual bloomers" according to a test. After a school year, those pupils gained more on IQ tests, mainly in the first two grades. Earlier, Rosenthal and Fode (1963) found that students who believed their rats were "maze-bright" got better results from them. The **Golem** label is from Babad, Inbar and Rosenthal (1982). Dov Eden extended the Pygmalion work to the workplace and to Israel Defense Forces training (Eden and Shani, 1982). |
| **Why it holds** | People with high expectations behave differently: Rosenthal summarised four channels: warmer **climate**, more **input** (material, attention), more **output** opportunities (chances to answer and try) and more detailed **feedback**. The person then performs better and also comes to expect more of themselves (the **Galatea effect**). |
| **Evidence** | **Mixed: real but smaller than the legend.** The 1968 study was heavily criticised (for example by Robert Thorndike) for its test and its small effects outside the youngest grades. Raudenbush's 1984 meta-analysis found the effect largest when teachers had known pupils for less than two weeks before receiving the expectation. **Jussim and Harber (2005)** concluded that expectation effects in classrooms are real but typically small, do not usually accumulate over years, and may be larger for low-achieving or stigmatised groups. Most teacher expectations are accurate rather than self-fulfilling. The Golem evidence is thinner still. |
| **Limits** | Expectations cannot replace skill or resources. False praise is detected. Effects are largest when the expecter has power and the other person is new or uncertain. |
| **Example** | A new manager inherits a junior engineer described as "weak". If he gives him only routine tasks and little feedback, the label confirms itself (Golem). If he gives him a stretch task with support and specific feedback, it often does not. |
| **Say it well** | "My expectations of people tend to come true, a bit like the Pygmalion effect, so I try to set them deliberately rather than inherit them." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Abraham Maslow, and what was psychology like in 1943?",
          md: md`**Abraham Maslow** (1908 to 1970) was born in Brooklyn, New York, the eldest child of Jewish immigrants from the Russian Empire. He published his theory of motivation in 1943, in the middle of the **Second World War**. American psychology was then dominated by two schools. **Behaviourism** studied only what could be observed, mostly how rewards and punishments shape the behaviour of rats and pigeons. **Psychoanalysis**, founded by the Austrian doctor **Sigmund Freud**, focused on hidden conflicts and mental illness. Maslow wanted a psychology of healthy, growing people: what they need, and what they become when those needs are met. In the 1950s and 1960s he helped found **humanistic psychology**, often called the "third force", and taught at Brandeis University near Boston. His ideas reached business through management writers of the same period, such as Douglas McGregor, which is how the hierarchy ended up in every management textbook and, eventually, drawn as a pyramid he never drew himself.`,
        },
        {
          kind: "md",
          md: md`### 4. Maslow's hierarchy of needs

| | |
|---|---|
| **Statement** | Human needs fall into levels, usually given as physiological, safety, love and belonging, esteem and self-actualisation, and lower needs tend to take priority when unmet. |
| **Origin** | **Abraham Maslow**, "A Theory of Human Motivation", *Psychological Review*, 1943; expanded in *Motivation and Personality* (1954). Later in life he discussed **self-transcendence** beyond self-actualisation. Maslow did **not** draw the famous pyramid: historians of management trace it to consultants and textbooks in the late 1950s and 1960s (Bridgman, Cummings and Ballard, 2019). Maslow himself said the order was not rigid. |
| **Why it holds** | Intuitively, someone hungry or afraid has little attention for status or meaning; there is a rough priority among needs. |
| **Evidence** | **Weak for the strict hierarchy, reasonable for the list.** Wahba and Bridwell's 1976 review found little support for the ranking. **Tay and Diener (2011)**, using Gallup World Poll data from 123 countries, found that the needs are broadly universal and linked to wellbeing, but people report social and esteem satisfaction even when basic needs are unmet: the needs work more in parallel than in sequence. |
| **Limits** | Different cultures weight belonging, family and faith differently; in Kuwait family and social belonging often come before individual self-actualisation, which fits Maslow's list but not his order. Do not use the pyramid to predict individual behaviour. |
| **Example** | A contractor's labour camp with poor housing and late wages: talk of "team spirit" will not work until pay and conditions are fixed. That is the sensible core of Maslow. |
| **Say it well** | "Maslow is a useful checklist of what people need, but the pyramid itself is a later drawing and the strict order does not hold up." |`,
        },
        {
          kind: "explain",
          prompt: "Tay and Diener found that people report social and esteem satisfaction even when their basic needs are not met. Why does that weaken the pyramid but not Maslow's list of needs?",
          answer: "The pyramid claims an order: higher needs only start to matter once lower ones are satisfied. If poor or insecure people still gain wellbeing from belonging and respect, then the needs are working in parallel, not in sequence, so the strict order fails. But the same data show that the needs themselves are found across 123 countries and are linked to wellbeing, so the list survives as a useful checklist of what people need.",
        },
      ],
    },
    {
      layer: "applied",
      title: "The numbers behind Dunbar and Matthew",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "Preferential attachment: why the gap keeps growing",
          given: md`Illustrative. Three energy commentators in Kuwait on a professional network have 9,000, 900 and 100 followers. Assume each new follower chooses whom to follow with probability proportional to existing followers (pure preferential attachment), and 1,000 new followers arrive.`,
          steps: [
            { md: md`**Total:** $\sum k = 9{,}000 + 900 + 100 = 10{,}000$.` },
            { md: md`**Probabilities:** $\Pi_A = 9{,}000/10{,}000 = 0.90$, $\Pi_B = 0.09$, $\Pi_C = 0.01$.` },
            { md: md`**Expected new followers:** A gets $0.90\times1{,}000 = 900$, B gets 90, C gets 10.` },
            { md: md`**New totals:** 9,900, 990 and 110. The ratios have not changed (A is still 10 times B), but the **absolute gap** between A and B has grown from 8,100 to 8,910.` },
            { md: md`**Real networks** add quality, luck and new entrants, and some show attachment that is even stronger than proportional. Either way, early position matters a great deal.` },
          ],
          result: md`Proportional attachment keeps shares fixed and widens absolute gaps, which is the arithmetic of the Matthew effect. The practical lesson: small early advantages (a first published study, a first successful pilot, a first talk) are worth more than they look, and so are policies that give newcomers a fair first chance.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: how sensitive is Dunbar's number?",
          given: md`Use $\log_{10} N = 0.093 + 3.389\,\log_{10} C_R$. Dunbar used a human neocortex ratio of $C_R = 4.1$. Then try $C_R = 3.8$, about 7% smaller.`,
          steps: [
            { md: md`For $C_R = 4.1$: $\log_{10} 4.1 = 0.6128$, so $\log_{10} N = 0.093 + 3.389\times0.6128 = 2.1697$.` },
            { md: md`$N = 10^{2.1697} \approx$ **148** (Dunbar reported 147.8).`, hidden: true, check: { prompt: "N for a neocortex ratio of 4.1 (people)", answer: 147.8, unit: "people", tolerance: { abs: 1 } } },
            { md: md`For $C_R = 3.8$: $\log_{10} 3.8 = 0.5798$, so $\log_{10} N = 0.093 + 3.389\times0.5798 = 2.0579$.` },
            { md: md`$N = 10^{2.0579} \approx$ **114**.`, hidden: true, check: { prompt: "N for a neocortex ratio of 3.8 (people)", answer: 114.3, unit: "people", tolerance: { abs: 1.5 } } },
          ],
          result: md`A 7% change in the input moves the answer by about 23%, because the exponent 3.389 amplifies errors. Add the statistical uncertainty in the fitted line and you see why critics say the data cannot pin down "150". The order of magnitude (around a hundred or two) is the defensible claim.`,
        },
        {
          kind: "feynman",
          prompt: "Explain the Pygmalion effect to a colleague who has just read that 'believing in your team doubles their performance'. Cover what the original study did, what later research found, and what a manager should actually do.",
          keyPoints: [
            "Rosenthal and Jacobson (1968) told teachers that randomly chosen pupils were 'bloomers'; those pupils gained more, mainly in the youngest grades.",
            "Expectations work through behaviour: warmer climate, more input, more chances to perform and better feedback.",
            "Later reviews (Raudenbush 1984; Jussim and Harber 2005) find real but usually small effects, largest when the expectation is formed early, and most expectations are simply accurate.",
            "Low expectations can also harm (the Golem effect), though that evidence is thinner.",
            "A manager should set expectations deliberately, give stretch tasks with support and specific feedback, and not rely on belief alone or on inherited labels.",
          ],
        },
      ],
    },
    {
      layer: "field",
      title: "Your team, your network, your career",
      blocks: [
        {
          kind: "md",
          md: md`### Using these ideas at work and in life

| Idea | At the ministry | In your ventures and network | Socially |
|---|---|---|---|
| Dunbar | You cannot know every engineer in every directorate. Choose who must be in your "50" (the people whose help you need each quarter) and keep in contact. | Investors and partners compete for limited slots in your active network. Keep a short list and real contact. | Your "15" are the people you would call at 3 a.m. Protect time for them. |
| Matthew | The first well-run project gives you the next, larger one. Make the first visible. | One reference customer attracts the next. Early credibility compounds. | Introductions flow to people who are already well connected; give introductions too. |
| Pygmalion and Golem | Set expectations for each team member deliberately in your first month. Do not inherit labels. | Expect a lot of partners and contractors, and say so specifically. | Your expectations of younger relatives shape how they see themselves. |
| Maslow | Late payment or unsafe site conditions will beat any motivational speech. Fix the basics first. | Early employees need security (a clear salary and role) before they care about the mission statement. | Belonging and respect matter to everyone; do not assume they come after money. |`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Quoting 150 as a law.** Say "about 150, and the number is debated". The layers idea is the useful part.
- **Treating the Matthew effect as fate.** If you are the newcomer, the answer is to find the first small, visible win, not to complain that the game is rigged.
- **False Pygmalion.** Telling someone "I know you are brilliant" while giving him nothing to do is detected immediately. Expectations are shown in assignments, feedback and attention.
- **Drawing the pyramid.** Using Maslow's pyramid in a presentation to experienced HR people or academics invites the correction. Present it as a list of needs.`,
        },
        {
          kind: "checklist",
          title: "First month with a new team",
          items: [
            "Write down, privately, what you expect each person can achieve in six months, independently of what you were told about them.",
            "Give each person one stretch task with clear support and a date.",
            "Give specific feedback within a week of each piece of work.",
            "Check the basics: pay, contracts, tools, safety, workload. Fix what you can before talking about motivation.",
            "Make the team's first success visible to the director: early recognition compounds.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl09-l03-p1",
            type: "short",
            prompt: md`You inherit a junior engineer whom your predecessor called "slow and not technical". Write what you would say to him in your first one-to-one (four to six sentences), and list two concrete actions for the first month. Apply what you learned about the Pygmalion and Golem effects, and about Maslow, without overstating the evidence.`,
            rubric: [
              "Sets a clear, high but realistic expectation in specific terms (a task, a standard, a date), not vague praise.",
              "Does not repeat or rely on the inherited label; signals a fresh start.",
              "Offers concrete support (time, resources, a mentor, regular feedback), showing expectations through behaviour.",
              "Checks basic needs or obstacles (workload, tools, clarity of role) before talking about motivation.",
              "The two actions are specific and dated (for example a stretch task with weekly review, feedback within a week).",
              "Respectful, warm register; no exaggerated claims about what belief alone can do.",
            ],
            modelAnswer: md`"I want to start fresh with everyone on the team, so I am not going by what anyone told me before; I would like to see your work myself. I think you can own the data review for the Shagaya monitoring reports: checking the monthly availability numbers and flagging anything odd. I will sit with you for the first one, and after that we will review your work together every Thursday for a month. Before that, tell me honestly: is there anything getting in your way at the moment, tools, workload, anything unclear about your role? By the end of the month I would like you to present the first review to the section head yourself."

**Actions:** (1) Week 1: assign the data review with a written checklist and one joint session; weekly 20-minute reviews with specific feedback. (2) Week 4: he presents the first review to the section head, with credit given to him by name.`,
            explanation: md`Expectations work through tasks, support, feedback and visibility. The answer ignores the old label, checks basic obstacles first and makes a fair early success visible.`,
            concepts: ["pl09.pygmalion-golem", "pl09.maslow", "pl09.matthew"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl09-r2", "pl09-r3", "pl09-r4", "pl09-r5", "pl09-r6"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl09-l03-q1",
      type: "mcq",
      prompt: "What was Dunbar's number originally derived from?",
      options: [
        "A survey of Facebook friend counts",
        "The relationship between neocortex ratio and group size across primates, extrapolated to humans",
        "Counts of guests at weddings",
        "Military unit sizes in the Roman army",
      ],
      answer: 1,
      explanation: md`Dunbar (1992, 1993) fitted group size against neocortex ratio for primates and extrapolated to the human ratio. Villages, army units and card lists were later used as supporting evidence.`,
      concepts: ["pl09.dunbar"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl09-l03-q2",
      type: "numeric",
      prompt: md`Three papers on soiling have 60, 30 and 10 citations. Under pure preferential attachment, what is the probability that the next citation goes to the paper with 30?`,
      answer: 0.3,
      tolerance: { abs: 0.005 },
      unit: "probability",
      explanation: md`$\Pi = 30/(60+30+10) = 30/100 = 0.30$.`,
      concepts: ["pl09.matthew"],
      difficulty: 1,
    },
    {
      id: "pl09-l03-q3",
      type: "mcq",
      prompt: "Who coined the term 'Matthew effect', and in what context?",
      options: [
        "Robin Dunbar, on primate group size",
        "Robert Merton, in 1968, on how eminent scientists receive disproportionate credit",
        "Abraham Maslow, on motivation",
        "Robert Rosenthal, on teacher expectations",
      ],
      answer: 1,
      explanation: md`Merton's 1968 Science paper, drawing on Harriet Zuckerman's interviews with Nobel laureates. Named after Matthew 25:29.`,
      concepts: ["pl09.matthew"],
      difficulty: 1,
    },
    {
      id: "pl09-l03-q4",
      type: "multi",
      prompt: "Which statements about the Pygmalion effect are supported by later research? (Select all that apply.)",
      options: [
        "Expectation effects exist but are usually small",
        "They are largest when the expectation is formed early, before the teacher knows the pupil well",
        "Most teacher expectations are accurate rather than self-fulfilling",
        "Believing in someone typically doubles their performance",
        "Effects may be larger for low-achieving or stigmatised groups",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`Raudenbush (1984) and Jussim and Harber (2005) support the first, second, third and fifth. "Doubling performance" is the legend, not the evidence.`,
      concepts: ["pl09.pygmalion-golem"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl09-l03-q5",
      type: "mcq",
      prompt: "What is true about the famous Maslow pyramid?",
      options: [
        "Maslow drew it in his 1943 paper",
        "It was popularised by management writers later; Maslow described levels but said the order was not rigid",
        "It has been confirmed exactly by global surveys",
        "It has six levels, starting with self-actualisation",
      ],
      answer: 1,
      explanation: md`The pyramid is a later visual (Bridgman, Cummings and Ballard, 2019, trace its history). Tay and Diener (2011) found the needs broadly universal but not strictly ordered.`,
      concepts: ["pl09.maslow"],
      difficulty: 1,
    },
    {
      id: "pl09-l03-q6",
      type: "decision",
      prompt: md`At a ministry workshop, a speaker says: "Science proves that a human can have exactly 150 friends, so our department should never exceed 150 staff." A colleague asks your view. What is the best reply?`,
      options: [
        { text: "\"Correct, that is Dunbar's number.\"", score: 0.1, feedback: "Repeats the overstatement." },
        { text: "\"Dunbar's estimate is about 150 and is debated, and it is about personal relationships. Organisations go beyond it with structure, so the useful lesson is to keep teams and units small enough that people know each other.\"", score: 1, feedback: "Accurate on the number, the debate and the right application." },
        { text: "\"Dunbar's number has been totally debunked.\"", score: 0.3, feedback: "Overcorrects: the precise figure is contested, but the idea of cognitive and time limits on relationships is reasonable." },
      ],
      explanation: md`Give the idea, its uncertainty and its sensible application in one breath.`,
      concepts: ["pl09.dunbar"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl09-l03-f1", front: "Dunbar's number", back: "About 150 stable relationships (Dunbar 1993: 147.8). Precise figure contested (Lindenfors et al. 2021).", concepts: ["pl09.dunbar"] },
    { id: "pl09-l03-f2", front: "Dunbar's layers", back: "About 5, 15, 50, 150, 500, 1,500: each roughly three times the previous.", concepts: ["pl09.dunbar"] },
    { id: "pl09-l03-f3", front: "Dunbar's regression", back: md`$\log_{10} N = 0.093 + 3.389\log_{10} C_R$; $C_R = 4.1$ gives about 148.`, concepts: ["pl09.dunbar"] },
    { id: "pl09-l03-f4", front: "Matthew effect: who and when", back: "Robert K. Merton, Science, 1968; based partly on Harriet Zuckerman's Nobel laureate interviews.", concepts: ["pl09.matthew"] },
    { id: "pl09-l03-f5", front: "Preferential attachment", back: md`New links go to node $i$ with probability $k_i/\sum k_j$: shares stay fixed, absolute gaps widen (Barabási and Albert 1999).`, concepts: ["pl09.matthew"] },
    { id: "pl09-l03-f6", front: "Pygmalion in the Classroom", back: "Rosenthal and Jacobson 1968: random 20% labelled 'bloomers' gained more, mainly in the youngest grades.", concepts: ["pl09.pygmalion-golem"] },
    { id: "pl09-l03-f7", front: "Pygmalion effect: why does a manager's high expectation change performance at all?", back: "It changes how he treats the person (more warmth, attention and feedback), and that treatment changes the performance.", concepts: ["pl09.pygmalion-golem"] },
    { id: "pl09-l03-f8", front: "Golem effect", back: "Low expectations from a teacher or manager can lower performance (Babad, Inbar and Rosenthal 1982); evidence thinner than for Pygmalion.", concepts: ["pl09.pygmalion-golem"] },
    { id: "pl09-l03-f9", front: "Maslow's hierarchy (1943): the two lowest needs", back: "Physiological, then safety.", concepts: ["pl09.maslow"] },
    { id: "pl09-l03-f10", front: "Maslow: evidence", back: "Needs broadly universal (Tay and Diener 2011, 123 countries) but not a strict sequence. Maslow did not draw the pyramid.", concepts: ["pl09.maslow"] },
    { id: "pl09-l03-f11", front: "Maslow's hierarchy (1943): the three higher needs, in order", back: "Love and belonging, esteem, self-actualisation.", concepts: ["pl09.maslow"] },
    { id: "pl09-l03-f12", front: "Galatea effect", back: "Your own expectations of yourself shape your performance.", concepts: ["pl09.pygmalion-golem"] },
    { id: "pl09-l03-f13", front: "Matthew effect: when does it fail?", back: "When quality, luck or fair rules (blind review, open tenders, scholarships) break the loop of cumulative advantage.", concepts: ["pl09.matthew"] },
    { id: "pl09-l03-f14", front: "At the ministry, how do you use the Matthew effect?", back: "Make your first project small, well run and visible: early credibility brings the next, larger project.", concepts: ["pl09.matthew"] },
  ],
};

export default lesson;
