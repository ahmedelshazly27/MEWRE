import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl13-l02",
  title: "Revolutions and the Great Depression, 1917 to 1939",
  summary:
    "The Russian revolutions and Stalin's Soviet Union; the rise of fascism in Italy and Germany; the Wall Street crash of 1929 and the Great Depression, with the three main explanations (Keynes, Friedman and Schwartz, the gold standard); how the slump helped bring Hitler to power; and how the Gulf moved from pearls to oil in the same years.",
  minutes: 35,
  takeaway:
    "After 1918, war and then the Great Depression discredited liberal capitalism for millions; communism and fascism offered radical answers, and a collapse of money and banks that policy failed to stop helped bring Hitler to power.",
  apply:
    "This week, when you hear a claim like 'the crash caused the Depression' or 'markets always recover by themselves', ask which mechanism the speaker has in mind: demand (Keynes), the money supply (Friedman and Schwartz) or the gold standard. Write two lines in your notes on which one their claim assumes.",
  objectives: [
    "You can explain how the Bolsheviks took power in 1917 and what Stalin's Soviet Union became (planning, collectivisation, terror).",
    "You can describe fascism as a political answer to the post-war crisis and name its leaders and dates.",
    "You can explain the causal chain of the Great Depression and compare the three main explanations.",
    "You can link the Depression to the rise of the Nazis and to the Gulf's shift from pearling to oil.",
  ],
  concepts: [
    { id: "pl13.russian-revolution", name: "The Russian revolutions of 1917", description: "In March 1917 (February in the old Russian calendar) the Tsar abdicated; in November (October old style) Lenin's Bolsheviks seized power, won a civil war and founded the Soviet Union in 1922.", competency: "pl-history", related: ["pl13.four-empires", "pl13.totalitarianism"] },
    { id: "pl13.totalitarianism", name: "Communism, fascism and the totalitarian state", description: "Two radical answers to the post-1918 crisis: Soviet communism (one party, planned economy, class struggle) and fascism (one party, extreme nationalism, the leader cult). Both used mass terror; they were enemies but shared methods.", competency: "pl-history", related: ["pl13.russian-revolution", "pl13.great-depression"] },
    { id: "pl13.great-depression", name: "The Great Depression", description: "The worldwide economic collapse of 1929 to the late 1930s: in the US, output fell by about a quarter and unemployment reached about 25 % in 1933; world trade shrank sharply; it helped bring extremists to power.", competency: "pl-history", related: ["pl13.depression-explanations", "pl13.totalitarianism"] },
    { id: "pl13.depression-explanations", name: "Three explanations of the Depression", description: "Keynes: a collapse of spending that markets did not correct; Friedman and Schwartz: the Federal Reserve let the money supply fall by about a third; Eichengreen and others: the gold standard spread deflation and tied governments' hands.", competency: "pl-history", related: ["pl13.great-depression"] },
    { id: "pl13.pearls-to-oil", name: "From pearls to oil in the Gulf", description: "In the 1920s and 1930s Japanese cultured pearls and the Depression ruined the Gulf's pearling economy; at the same time oil was found in Bahrain (1932), Kuwait (Burgan, 1938) and Saudi Arabia (1938).", competency: "pl-history", related: ["pl13.great-depression"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Revolutions, then a collapse",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`The interwar years are the best natural experiment in what happens when an economic crisis is badly handled: unemployment, anger, and then extremists in power. Every central banker and finance minister since, including those who managed 2008 and COVID, learned from 1929. And the same decade is when Kuwait's old economy, pearling, collapsed and its new one, oil, was found. You will understand your own sector better if you know this story.`,
        },
        {
          kind: "timeline",
          title: "Revolutions and depression, 1917 to 1939",
          events: [
            { year: 1917, label: "Russian revolutions", detail: "The Tsar abdicates (March); the Bolsheviks seize power (November)." },
            { year: 1922, label: "USSR; Mussolini in power", detail: "The Soviet Union is founded; Mussolini becomes prime minister of Italy." },
            { year: 1923, label: "German hyperinflation", detail: "Prices double every few days; savings are wiped out." },
            { year: 1929, label: "Wall Street crash", detail: "US share prices collapse in late October." },
            { year: 1933, label: "Hitler; Roosevelt", detail: "Hitler becomes German chancellor (30 January); Roosevelt starts the New Deal (March)." },
            { year: 1936, label: "Keynes's General Theory", detail: "Keynes argues that economies can stay stuck in mass unemployment." },
            { year: 1938, label: "Oil at Burgan, Kuwait", detail: "Oil is struck in commercial quantity in Kuwait (February), weeks before Saudi Arabia's find at Dammam." },
          ],
          caption: "Anchor dates: 1917, 1929, 1933.",
        },
        {
          kind: "md",
          md: md`### The world before: a broken order

By 1919 the old order had failed in the most visible way possible: about ten million soldiers dead for little clear purpose. Kings had fallen in Russia, Germany and Austria. Many people concluded that the pre-war system, rule by elites, free markets and the gold standard, was finished. Three answers competed for the next twenty years:

1. **Communism:** abolish private property and markets, and let one party rule in the name of the working class (Russia from 1917).
2. **Fascism:** a single leader and party, extreme nationalism, the nation above the individual, violence as a method (Italy from 1922, Germany from 1933).
3. **Reformed liberal democracy:** keep elections and markets, but let the state manage the economy and protect the unemployed (the United States' New Deal from 1933, Scandinavia, and later the post-1945 West).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Lenin and Stalin?",
          md: md`**Vladimir Lenin** (1870 to 1924) was a Russian Marxist revolutionary who led the **Bolsheviks**, a small, disciplined party. **What was going on:** in March 1917, with Russia losing the war and its cities short of bread, strikes and mutinies forced **Tsar Nicholas II** to abdicate. A weak provisional government kept fighting the war. Lenin, returning from exile in Switzerland with German help, promised "peace, land and bread" and seized power in **November 1917**. The Bolsheviks made peace with Germany (1918), won a brutal civil war and founded the **Soviet Union** (USSR) in 1922. **Joseph Stalin** (1878 to 1953), a Georgian party official, outmanoeuvred his rivals after Lenin's death and by about 1929 ruled alone. **Why it matters:** the USSR became one of the two superpowers of the twentieth century.`,
        },
        {
          kind: "md",
          md: md`### Stalin's revolution from above

From 1928 Stalin launched **five-year plans** to industrialise at any cost: steel mills, dams and tractor factories built by state order. To feed the cities and pay for machines, he forced peasants into **collective farms** (collectivisation). Resistance was crushed, grain was seized, and in 1932 to 1933 a **famine** killed millions, especially in Ukraine (where it is called the **Holodomor**) and Kazakhstan. In the **Great Terror** of 1936 to 1938, hundreds of thousands were shot and many more sent to the **Gulag**, a network of labour camps.

The result was a paradox that shaped the century: the USSR became an industrial power strong enough to defeat Hitler's armies, at a human cost that historians count in millions.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Numbers and labels that are contested",
          md: md`Estimates of famine deaths in the USSR in 1930 to 1933 range from about 5.5 to over 8 million, with roughly 3.5 to 5 million in Ukraine. Whether the Ukrainian famine was a **genocide** (an intent to destroy Ukrainians as a people) is debated among historians; Ukraine and a number of other states officially recognise it as one, and other scholars stress that grain seizures also devastated Kazakhstan and parts of Russia. Soviet records cited by historians list about 680,000 executions in 1937 to 1938. Give ranges and name the debate.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was fascism, and who were Mussolini and Hitler?",
          md: md`**Fascism** takes its name from the Italian *fasci*, bundles of rods symbolising unity and authority. **Benito Mussolini** (1883 to 1945), a former socialist journalist, built a movement of war veterans and street fighters and, after the **March on Rome** (October 1922), was made prime minister by the king; by 1926 he ruled as dictator. **Adolf Hitler** (1889 to 1945), an Austrian-born veteran of the German army, led the **Nazi** party (National Socialists), which added an obsessive racial antisemitism to fascist ideas. **Why it matters:** fascism promised order, national pride and jobs to people frightened of communism and humiliated by defeat or economic ruin. The Depression gave Hitler his chance.`,
        },
        {
          kind: "explain",
          prompt: "Why did both communism and fascism gain followers after 1918, even though they were bitter enemies?",
          answer: "Both fed on the same failure: a war that killed millions, monarchies that collapsed, and economies that delivered inflation and unemployment. Each offered a total answer and a strong state in place of a system that seemed discredited. Communism appealed to workers and peasants with promises of land, bread and equality; fascism appealed to veterans, the middle classes and nationalists who feared communism and wanted national revival.",
        },
        {
          kind: "md",
          md: md`### The Great Depression: from a crash to a collapse

The 1920s were a boom in the **United States**: cars, radios, electricity, and share prices rising fast, often bought with borrowed money. In late **October 1929** the New York stock market crashed. A crash alone does not make a decade-long depression. What turned it into one was a chain:

- **Banks failed.** Thousands of US banks collapsed between 1930 and 1933 as frightened depositors rushed to withdraw cash. With no deposit insurance, each failure frightened others.
- **Money shrank.** As banks failed and people hoarded cash, the US money supply fell by about a third, and the central bank, the **Federal Reserve**, did not act to stop it.
- **Prices fell (deflation).** Farmers and firms earned less, but their debts stayed the same, so defaults spread.
- **The gold standard spread it.** Most currencies were tied to gold; to defend that link, countries raised interest rates and cut spending in a slump, exporting the deflation.
- **Trade walls.** The US raised tariffs (the Smoot-Hawley Act, 1930) and others retaliated; world trade shrank by about two-thirds in value between 1929 and 1933.

By **1933** about **a quarter** of American workers were unemployed. In **Germany**, which depended on American loans, about six million were out of work by 1932.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "US unemployment rate, 1929 to 1939 (%)",
          xKey: "year",
          xLabel: "Year",
          yLabel: "Unemployment (% of labour force)",
          series: [{ key: "u", label: "Unemployment rate" }],
          data: [
            { year: "1929", u: 3.2 },
            { year: "1930", u: 8.7 },
            { year: "1931", u: 15.9 },
            { year: "1932", u: 23.6 },
            { year: "1933", u: 24.9 },
            { year: "1934", u: 21.7 },
            { year: "1935", u: 20.1 },
            { year: "1936", u: 16.9 },
            { year: "1937", u: 14.3 },
            { year: "1938", u: 19 },
            { year: "1939", u: 17.2 },
          ],
          caption: "Approximate annual figures from the widely used Lebergott series (US historical statistics); other estimates that count emergency relief workers as employed are several points lower. Note the second dip in 1938, after spending was cut and policy tightened in 1937.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the gold standard?",
          md: md`Under the **gold standard**, a country promised to exchange its paper money for a fixed amount of gold. Britain led the system before 1914; it was suspended in the war and rebuilt in the 1920s. **Why it mattered:** a country losing gold had to raise interest rates and squeeze its economy to keep the promise, even in a slump. Countries that left gold earlier, such as **Britain in 1931**, generally began to recover earlier than those that clung on, such as France until 1936. The United States effectively left gold for domestic purposes in 1933. This pattern is one of the strongest pieces of evidence in the Depression debate.`,
        },
        {
          kind: "explain",
          prompt: "Why did falling prices (deflation) make the Depression worse instead of helping people afford things?",
          answer: "Because debts are fixed in money terms. When prices and wages fall, farmers, firms and households earn less but owe the same, so the real burden of debt rises and more of them default. Defaults hit banks, banks fail, credit dries up and spending falls further. People also delay buying when they expect prices to keep falling, which deepens the slump.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking the Depression apart",
      blocks: [
        {
          kind: "md",
          md: md`### Three explanations, compared

| Explanation | Core claim | Who | What it implies |
|---|---|---|---|
| **Demand collapse** | Spending fell and the economy got stuck; wages and prices did not adjust fast enough to restore full employment | **John Maynard Keynes**, *The General Theory* (1936) | Governments should spend and borrow in a slump |
| **Monetary collapse** | The Federal Reserve let the money supply fall by about a third and let banks fail | **Milton Friedman and Anna Schwartz**, *A Monetary History of the United States* (1963) | Central banks must flood the system with money in a panic |
| **Golden fetters** | The gold standard spread deflation worldwide and stopped countries from responding | **Barry Eichengreen**, *Golden Fetters* (1992), and Peter Temin | Leaving gold, or flexible currencies, allow recovery |

These are not rivals in the way they first appear. Most economists today see them as parts of one story: a shock, a banking and money collapse that policy allowed, transmitted worldwide by gold, with demand falling as a result.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Keynes, Friedman and Roosevelt?",
          md: md`**John Maynard Keynes** (1883 to 1946) was a Cambridge economist who had already attacked the Versailles reparations in 1919. His 1936 book argued that an economy could stay in mass unemployment and that the state should fill the gap in spending. **Milton Friedman** (1912 to 2006), a University of Chicago economist, with **Anna Schwartz**, blamed the Federal Reserve. **Franklin D. Roosevelt** (president 1933 to 1945) launched the **New Deal**: bank deposit insurance, public works, social security and leaving the gold standard. His first inaugural address (March 1933) contains the famous line: "the only thing we have to fear is fear itself." **Why they matter:** their ideas, fiercely debated ever since, shaped how governments fought the crises of 2008 and 2020.`,
        },
        {
          kind: "md",
          md: md`### A primary source: the central banker's apology

In 2002, at a conference for Milton Friedman's ninetieth birthday, **Ben Bernanke**, then a governor of the Federal Reserve and a scholar of the Depression, ended his speech by addressing Friedman and Schwartz:

> "Regarding the Great Depression. You're right, we did it. We're very sorry. But thanks to you, we won't do it again."

Six years later, as chairman of the Federal Reserve in the 2008 crisis, Bernanke did the opposite of 1930: he lent massively to stop the banking system from collapsing. You will meet that story in lesson 5.`,
        },
        {
          kind: "flow",
          title: "From the Depression to Hitler",
          steps: [
            { label: "Crash and bank failures", detail: "1929 to 1931; American loans to Germany dry up" },
            { label: "Mass unemployment in Germany", detail: "About six million unemployed by 1932" },
            { label: "Austerity under the gold link", detail: "The government cuts spending and wages" },
            { label: "Voters turn to extremes", detail: "Nazi vote: 2.6 % (1928), 18.3 % (1930), 37.3 % (July 1932)" },
            { label: "Hitler appointed chancellor", detail: "30 January 1933, by President Hindenburg on the advice of conservative politicians" },
            { label: "Dictatorship", detail: "Emergency decrees and the Enabling Act (March 1933) end democracy" },
          ],
          caption: "Hitler did not win a majority in a free election; he was appointed by conservatives who thought they could control him.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Weimar Republic, and why was 1923 so bad?",
          md: md`The **Weimar Republic** (1919 to 1933, named after the town where its constitution was written) was Germany's first democracy, born from defeat and signing the hated Versailles treaty. **In 1923** the government printed money to pay its bills while French and Belgian troops occupied the Ruhr industrial region over missed reparation payments; prices rose so fast that people were paid twice a day and savings became worthless. **Why it matters:** the middle classes lost their savings and their trust in the republic, and when the Depression hit a few years later many no longer believed democracy could protect them. Hyperinflation is covered fully in the module on money and markets.`,
        },
        {
          kind: "question",
          question: {
            id: "pl13-l02-p1",
            type: "mcq",
            prompt: "A friend says: 'The Depression happened because the stock market crashed in 1929.' Which response best reflects what historians and economists think?",
            options: [
              "Correct: the crash alone wiped out enough wealth to cause a decade of depression.",
              "The crash was a trigger; what made it a Great Depression was bank failures, a shrinking money supply, the gold standard and policy mistakes.",
              "The crash had nothing to do with it; the Depression was caused by the First World War.",
              "It was caused by Roosevelt's New Deal.",
            ],
            answer: 1,
            explanation: md`Other crashes (for example 1987) did not cause depressions. The difference in 1929 to 1933 was the collapse of banks and money, spread by gold, while policy made it worse.`,
            concepts: ["pl13.great-depression", "pl13.depression-explanations"],
            difficulty: 2,
          },
        },
        {
          kind: "md",
          md: md`### Meanwhile in the Gulf: pearls die, oil is found

For generations, **pearling** was the backbone of Kuwait's economy alongside trade: each summer, crews on wooden boats spent months diving on the oyster banks, financed by merchants with debts carried from season to season. In the 1920s Japanese producers, led by **Kokichi Mikimoto**, began selling **cultured pearls** grown in farmed oysters, much cheaper than natural ones. Then the Depression destroyed demand for luxuries in Europe and America. Within a decade the industry collapsed, and with it the livelihood of many families.

At the same moment, geologists and oil companies were exploring the Gulf. Oil was struck in **Bahrain in 1932**. In 1934 Sheikh **Ahmad Al-Jaber Al-Sabah** granted a concession to the **Kuwait Oil Company**, a joint venture of the Anglo-Persian Oil Company (later BP) and the American Gulf Oil. In **February 1938** oil was found at **Burgan**, and weeks later Saudi Arabia's first commercial well came in at Dammam. The Second World War delayed exports until 1946.`,
        },
        {
          kind: "explain",
          prompt: "How did a slump in America and a technology in Japan reach the divers of Kuwait in the 1930s?",
          answer: "Natural pearls were a luxury good sold to rich buyers in Europe, America and India. Cultured pearls from Japan offered a cheap substitute, which cut prices, and then the Depression cut rich buyers' spending. Both hit the demand for Gulf pearls at once, so boats stopped sailing and merchants and divers lost their income. It shows how a commodity economy depends on distant markets it cannot control, a lesson that applies to oil today.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using the interwar story well",
      blocks: [
        {
          kind: "md",
          md: md`### So what for today

- **Crises are made worse or better by policy.** The lesson most economists draw from 1929 to 1933: in a panic, let the central bank act as lender of last resort, protect deposits, and do not tighten too early (as the US did in 1937). This guided the responses to 2008 and 2020.
- **Economic pain changes politics.** Humiliation plus unemployment made extremists electable in Germany. Researchers still study how austerity and job losses affect votes.
- **One-commodity economies are fragile.** Pearling's collapse is a Kuwaiti precedent for thinking about oil, diversification and Vision 2035.
- **Link:** the gold standard's fate connects to the module on money and markets (Bretton Woods and the end of gold).`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Hitler was elected."** The Nazis became the largest party in 1932 with about 37 % of the vote, but Hitler was **appointed** chancellor and then dismantled democracy.
- **"The crash caused the Depression."** It was the trigger; the banking and money collapse made it great.
- **"Roosevelt ended the Depression."** The New Deal helped recovery after 1933, but unemployment stayed high until rearmament and the war.
- **Moral equivalence or comparison games.** Comparing Stalin's and Hitler's crimes by numbers rarely helps a conversation; describe what each regime did.
- **Mixing up the two Russian revolutions.** February (the Tsar falls) and October (the Bolsheviks take power) are different events; in the Western calendar they fell in March and November 1917.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a smart 16-year-old cousin, without jargon, how a stock market crash in New York in 1929 ended up helping Hitler come to power in Germany.",
          keyPoints: [
            "The crash frightened people and banks; thousands of American banks failed and money and credit shrank.",
            "Germany depended on American loans, which were pulled back, so German firms failed and about six million were unemployed by 1932.",
            "The gold standard and government austerity spread and deepened the slump instead of fighting it.",
            "Desperate and humiliated voters turned to extreme parties; the Nazi vote rose from under 3 % to about 37 %.",
            "Conservative politicians had Hitler appointed chancellor in January 1933, thinking they could control him, and he quickly ended democracy.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl13-l02-p2",
            type: "short",
            prompt: md`Write a short note (100 to 150 words) for a colleague preparing a talk on Kuwait's economic diversification. Use the collapse of pearling in the 1930s as the opening story, accurately, and draw one careful lesson for an oil economy today.`,
            rubric: [
              "Describes pearling as a central part of Kuwait's pre-oil economy.",
              "Names the two causes of its collapse: Japanese cultured pearls and the Depression's fall in luxury demand.",
              "Mentions the timing of oil (Burgan, 1938; exports after the war) accurately.",
              "Draws a careful lesson (dependence on one export whose price and demand are set elsewhere) without overclaiming that oil will collapse the same way.",
              "Clear and concise, suitable for a talk opening.",
            ],
            modelAnswer: md`"Open with the 1930s. For generations, Kuwait lived from the sea: trade and, above all, pearling, with crews diving all summer on credit from merchants. Then, within about a decade, two distant shocks ended it: Japanese cultured pearls offered a cheap substitute, and the Great Depression wiped out rich buyers' demand. Boats stopped sailing and families lost their income. By luck, oil was struck at Burgan in 1938, and exports began in 1946. The lesson for today is not that oil will vanish the same way, since energy demand behaves differently from luxury demand, but that an economy built on one export is exposed to technologies and markets it does not control. Diversification is insurance against a shock we cannot yet name."`,
            explanation: md`The strongest notes keep the history exact and the lesson modest: exposure to external shocks, not a prediction.`,
            concepts: ["pl13.pearls-to-oil", "pl13.great-depression"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl13-r1", "pl13-r5", "pl13-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl13-l02-q1",
      type: "mcq",
      prompt: "What happened in Russia in the two revolutions of 1917?",
      options: [
        "The Tsar defeated a Bolshevik uprising, then abdicated in favour of his son",
        "First the Tsar abdicated and a provisional government took over; then Lenin's Bolsheviks seized power",
        "The Bolsheviks seized power first, and the Tsar abdicated later in protest",
        "Germany occupied Moscow and installed Lenin",
      ],
      answer: 1,
      explanation: md`The February revolution (March in the Western calendar) ended the monarchy; the October revolution (November) brought the Bolsheviks to power.`,
      concepts: ["pl13.russian-revolution"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl13-l02-q2",
      type: "order",
      prompt: "Order these events, oldest first.",
      items: [
        "The Bolsheviks seize power in Russia",
        "Mussolini becomes prime minister of Italy",
        "Hyperinflation peaks in Germany",
        "The Wall Street crash",
        "Hitler is appointed chancellor of Germany",
      ],
      explanation: md`1917, 1922, 1923, 1929, 1933.`,
      concepts: ["pl13.russian-revolution", "pl13.totalitarianism", "pl13.great-depression"],
      difficulty: 2,
    },
    {
      id: "pl13-l02-q3",
      type: "mcq",
      prompt: "Which explanation of the Great Depression is most associated with Milton Friedman and Anna Schwartz?",
      options: [
        "The gold standard spread deflation worldwide",
        "The Federal Reserve allowed the money supply to collapse by about a third",
        "Spending collapsed and governments needed to borrow and spend",
        "Excessive wages caused unemployment",
      ],
      answer: 1,
      explanation: md`Their 1963 book blamed the Federal Reserve. Keynes stressed demand; Eichengreen and Temin stressed the gold standard.`,
      concepts: ["pl13.depression-explanations"],
      difficulty: 1,
    },
    {
      id: "pl13-l02-q4",
      type: "mcq",
      prompt: "What does the experience of countries leaving the gold standard in the 1930s suggest?",
      options: [
        "Leaving gold made the Depression worse everywhere",
        "Countries that left gold earlier generally started to recover earlier",
        "Leaving gold made no difference",
        "Only countries that never left gold recovered",
      ],
      answer: 1,
      explanation: md`Britain left in 1931 and recovered earlier than France, which held on until 1936. Freed from defending gold, countries could cut interest rates and stop deflation.`,
      concepts: ["pl13.depression-explanations"],
      difficulty: 2,
    },
    {
      id: "pl13-l02-q5",
      type: "multi",
      prompt: "Which statements about Hitler's rise to power are accurate? (Select all that apply.)",
      options: [
        "The Nazi vote rose sharply after the Depression hit Germany.",
        "Hitler won an absolute majority in a free election in 1932.",
        "He was appointed chancellor in January 1933 by President Hindenburg.",
        "Conservative politicians believed they could control him.",
      ],
      answer: [0, 2, 3],
      explanation: md`The Nazi vote rose from 2.6 % (1928) to about 37 % (July 1932), the largest party but never a majority in a free election. He was appointed, with conservatives expecting to manage him.`,
      concepts: ["pl13.totalitarianism", "pl13.great-depression"],
      difficulty: 2,
    },
    {
      id: "pl13-l02-q6",
      type: "multi",
      prompt: "Which two developments ruined the Gulf's pearling economy in the 1920s and 1930s? (Select all that apply.)",
      options: [
        "Japanese cultured pearls",
        "The discovery of oil in Kuwait",
        "The Great Depression's collapse of luxury demand",
        "A British ban on pearl diving",
      ],
      answer: [0, 2],
      explanation: md`Cultured pearls undercut prices and the Depression cut demand. Oil came later (1938, exports from 1946) and did not cause the collapse, though it replaced pearling as the economy's base.`,
      concepts: ["pl13.pearls-to-oil"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl13-l02-f1", front: "Russia 1917: what was the difference between the February and October revolutions?", back: "February (March, Western calendar): the Tsar abdicated. October (November): Lenin's Bolsheviks seized power.", concepts: ["pl13.russian-revolution"] },
    { id: "pl13-l02-f2", front: "Stalin's collectivisation: what did it cause in 1932 to 1933?", back: "A famine that killed millions, especially in Ukraine (the Holodomor) and Kazakhstan.", concepts: ["pl13.totalitarianism"] },
    { id: "pl13-l02-f3", front: "Why did fascism attract followers after 1918?", back: "It promised order, national revival and protection from communism to people humiliated by defeat or ruined by crisis.", concepts: ["pl13.totalitarianism"] },
    { id: "pl13-l02-f4", front: "Great Depression: why was the 1929 crash only the trigger?", back: "The depth came from bank failures and a collapsing money supply, spread by the gold standard and made worse by policy.", concepts: ["pl13.great-depression"] },
    { id: "pl13-l02-f5", front: "US unemployment at the bottom of the Great Depression (1933)", back: "About 25 %: one worker in four.", concepts: ["pl13.great-depression"] },
    { id: "pl13-l02-f6", front: "Friedman and Schwartz's explanation of the Depression", back: "The Federal Reserve let the money supply fall by about a third and let banks fail.", concepts: ["pl13.depression-explanations"] },
    { id: "pl13-l02-f7", front: "Keynes's explanation of the Depression (General Theory, 1936)", back: "Total spending collapsed and the economy stayed stuck; the state should spend to fill the gap.", concepts: ["pl13.depression-explanations"] },
    { id: "pl13-l02-f8", front: "How did the gold standard deepen the Depression?", back: "To defend the gold link, countries raised interest rates and cut spending in a slump, spreading deflation.", concepts: ["pl13.depression-explanations"] },
    { id: "pl13-l02-f9", front: "Was Hitler elected to power?", back: "No: the Nazis won about 37 % at their peak in a free election; Hitler was appointed chancellor in January 1933.", concepts: ["pl13.totalitarianism"] },
    { id: "pl13-l02-f10", front: "Why did Gulf pearling collapse in the 1930s?", back: "Cheap Japanese cultured pearls plus the Depression's collapse in luxury demand.", concepts: ["pl13.pearls-to-oil"] },
    { id: "pl13-l02-f11", front: "Kuwait's oil discovery: where and when?", back: "Burgan, February 1938; exports began in 1946 after the war.", concepts: ["pl13.pearls-to-oil"] },
    { id: "pl13-l02-f12", front: "At the ministry: what does pearling's collapse suggest about depending on oil?", back: "An economy built on one export is exposed to technologies and markets it does not control; diversification is insurance.", concepts: ["pl13.pearls-to-oil"] },
  ],
};

export default lesson;
