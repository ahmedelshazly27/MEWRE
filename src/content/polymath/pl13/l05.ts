import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl13-l05",
  title: "From 1990 to today: one world, many shocks",
  summary:
    "The end of the Soviet Union and the 'end of history' debate; the invasion and liberation of Kuwait; globalisation and the rise of China; 9/11 and the wars in Afghanistan and Iraq; the 2008 financial crisis; the Arab uprisings; and the digital age, the pandemic and the return of great-power war. With the two big frameworks (Fukuyama and Huntington) and how to judge them.",
  minutes: 35,
  takeaway:
    "After 1991 a US-led, globalised, digital world lifted hundreds of millions out of poverty and made China a superpower, but repeated shocks (9/11, 2008, the pandemic, war in Ukraine) showed that history had not ended.",
  apply:
    "This week, take one current news story and place it on the chain from this lesson: which earlier event or trend (1991, 2001, 2008, China's WTO entry, the smartphone) does it continue? Write two sentences linking them and share them with one person.",
  objectives: [
    "You can explain why the Soviet Union collapsed in 1991 and describe the two big frameworks for the world after it (Fukuyama, Huntington) and their limits.",
    "You can describe the invasion and liberation of Kuwait in 1990 to 1991 in its world context.",
    "You can explain globalisation and China's rise, and the causes and consequences of 9/11 and of the 2008 crisis.",
    "You can connect today's big themes (digital technology, AI, the pandemic, Ukraine, Gaza) to the longer story without taking sides on contested questions.",
  ],
  concepts: [
    { id: "pl13.end-of-cold-war", name: "The end of the Cold War and the USSR", description: "Gorbachev's reforms (from 1985) opened the system; Eastern Europe's regimes fell in 1989, Germany reunited in 1990 and the Soviet Union dissolved in December 1991, leaving the US as the sole superpower.", competency: "pl-history", related: ["pl13.cold-war", "pl13.globalisation"] },
    { id: "pl13.gulf-war-1991", name: "The invasion and liberation of Kuwait", description: "Iraq invaded Kuwait on 2 August 1990; a UN-authorised, US-led coalition began the air war on 17 January 1991 and liberated Kuwait on 26 February 1991, the first big test of the post-Cold War order.", competency: "pl-history", related: ["pl13.end-of-cold-war", "pl13.oil-age"] },
    { id: "pl13.globalisation", name: "Globalisation and China's rise", description: "The integration of world markets after 1990 (trade, finance, supply chains, the internet), with China's market reforms from 1978 and its WTO entry in 2001 making it the world's factory and second-largest economy.", competency: "pl-history", related: ["pl13.end-of-cold-war", "pl13.crisis-2008"] },
    { id: "pl13.war-on-terror", name: "9/11 and the wars that followed", description: "Al-Qaeda's attacks of 11 September 2001 killed nearly 3,000 people; the US invaded Afghanistan (2001) and Iraq (2003, on weapons claims that proved false), with long wars and regional upheaval.", competency: "pl-history", related: ["pl13.gulf-war-1991"] },
    { id: "pl13.crisis-2008", name: "The 2008 global financial crisis", description: "A US housing bubble financed by risky mortgages and leveraged banks burst; after Lehman Brothers failed (15 September 2008), credit froze worldwide. Governments and central banks, remembering 1929, rescued banks and flooded markets with money.", competency: "pl-history", related: ["pl13.depression-explanations", "pl13.globalisation"] },
    { id: "pl13.end-of-history-debate", name: "End of history versus clash of civilisations", description: "Fukuyama (1989): liberal democracy may be the end point of ideological evolution. Huntington (1993): future conflicts will run along cultural and civilisational lines. Both were influential and both are heavily criticised.", competency: "pl-history", related: ["pl13.end-of-cold-war", "pl13.war-on-terror"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The end of the Soviet Union and a new order",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You were born into this period, so it feels like "the news" rather than history. But the world you plan energy projects in, with Chinese solar panels, dollar finance, global supply chains, security ties with the US and AI arriving at work, was shaped by a few big events since 1990. Placing them in a chain lets you read today's news with depth instead of reacting to each headline.`,
        },
        {
          kind: "timeline",
          title: "Since 1989: ten anchors",
          events: [
            { year: 1989, label: "Berlin Wall falls", detail: "Eastern Europe's communist regimes collapse." },
            { year: 1990, label: "Iraq invades Kuwait", detail: "2 August; Germany reunites on 3 October." },
            { year: 1991, label: "Kuwait liberated; USSR dissolves", detail: "Liberation on 26 February; the Soviet Union ends in December." },
            { year: 2001, label: "9/11; China joins the WTO", detail: "Al-Qaeda attacks the US (September); China enters the World Trade Organization (December)." },
            { year: 2003, label: "Invasion of Iraq", detail: "A US-led coalition topples Saddam Hussein." },
            { year: 2007, label: "The smartphone", detail: "The iPhone launches; mobile internet goes mass-market." },
            { year: 2008, label: "Global financial crisis", detail: "Lehman Brothers fails on 15 September." },
            { year: 2011, label: "Arab uprisings", detail: "Rulers fall in Tunisia and Egypt; war in Libya, Syria and Yemen." },
            { year: 2020, label: "COVID-19 pandemic", detail: "Declared a pandemic by the WHO on 11 March." },
            { year: 2022, label: "War in Ukraine; ChatGPT", detail: "Russia's full-scale invasion of Ukraine (24 February); generative AI reaches the public (November)." },
          ],
          caption: "Anchor dates: 1991, 2001, 2008, 2020.",
        },
        {
          kind: "md",
          md: md`### The world before: a tired superpower

By the early 1980s the Soviet economy was stagnating: it could build missiles but not enough consumer goods, food had to be imported, and the war in Afghanistan was draining money and morale. Oil exports had kept it afloat, so the collapse of oil prices in 1986 hurt badly. Meanwhile the US, under **Ronald Reagan** (president 1981 to 1989), raised military spending.

In 1985 the Soviet Communist Party chose a young reformer, **Mikhail Gorbachev**. He wanted to save the system, not end it, through **glasnost** (openness: free discussion, fewer lies) and **perestroika** (restructuring the economy). Openness let people say what they thought of the system, and economic reform disrupted it without making it work. In 1989 Gorbachev refused to send tanks to keep Eastern Europe's regimes in power, as Moscow had done in 1956 and 1968. They fell one by one; the **Berlin Wall** was opened on **9 November 1989**, and Germany reunited in October 1990. After a failed coup by hardliners in August 1991, the Soviet republics left one after another, and on **26 December 1991** the Soviet Union formally ceased to exist, splitting into fifteen states, the largest of them Russia.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Mikhail Gorbachev?",
          md: md`**Mikhail Gorbachev** (1931 to 2022) was the last leader of the Soviet Union (1985 to 1991). **What was going on:** he inherited a stagnant economy, a costly war in Afghanistan and a population that no longer believed official propaganda. He withdrew Soviet troops from Afghanistan (1989), signed major arms-control treaties with the US, and let Eastern Europe go without war. He won the Nobel Peace Prize in 1990. **Why it matters:** in the West he is remembered as the man who ended the Cold War peacefully; in Russia many blame him for the collapse of their state and the hardship of the 1990s. Both views explain a lot about Russia today.`,
        },
        {
          kind: "flow",
          title: "Why the Soviet Union collapsed",
          steps: [
            { label: "Stagnant economy", detail: "Central planning could not match Western productivity" },
            { label: "Costly commitments", detail: "Arms race, Afghanistan, falling oil prices after 1986" },
            { label: "Gorbachev's reforms", detail: "Glasnost and perestroika from 1985" },
            { label: "Eastern Europe released", detail: "1989: no tanks; regimes fall" },
            { label: "Republics break away", detail: "Failed coup of August 1991 accelerates it" },
            { label: "USSR dissolves", detail: "December 1991: fifteen independent states" },
          ],
          caption: "Historians weigh these differently: some stress Western pressure, others internal economic failure, others Gorbachev's own choices. Most agree that no single cause is enough.",
        },
        {
          kind: "explain",
          prompt: "Why did Gorbachev's reforms, meant to save the Soviet system, end up destroying it?",
          answer: "The system rested on a monopoly of information and the threat of force. Glasnost let people criticise openly, which revealed how little support the system had. Perestroika disrupted the planned economy without creating working markets, so shortages got worse. And when Gorbachev refused to use force in Eastern Europe, the regimes there and then the Soviet republics saw they could leave. Reforms removed the props without replacing them.",
        },
        {
          kind: "md",
          md: md`### Two maps of the new world

| | Francis Fukuyama | Samuel Huntington |
|---|---|---|
| **Idea** | "The End of History?" (1989 essay; 1992 book): with communism's fall, **liberal democracy and market economies** may be the end point of humanity's ideological evolution; no rival system has a universal appeal | "The Clash of Civilizations?" (1993 article; 1996 book): the main conflicts after the Cold War will be between **civilisations** (Western, Islamic, Sinic, Orthodox, Hindu and others), not ideologies or states |
| **What it got right** | Democracy and markets spread widely in the 1990s; no rival ideology with global appeal like communism has emerged | Identity, religion and culture became central in many conflicts |
| **Main criticisms** | Authoritarian China grew rich; democracy has retreated in many countries since the mid-2000s | Civilisations are not single actors; most wars and rivalries since have been within civilisations (for example Iraq and Kuwait, Russia and Ukraine); critics say it treats Islam as one bloc and can become self-fulfilling |

Both are **frameworks**, not predictions to be scored right or wrong. Use them as lenses, and name their limits when you do.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Fukuyama and Huntington?",
          md: md`**Francis Fukuyama** (born 1952) is an American political scientist, then working at the US State Department, who drew on the German philosopher Hegel's idea of history as a progression of ideas. His essay is often misquoted as saying that "events would stop"; he meant the competition of big ideas about how to govern. **Samuel Huntington** (1927 to 2008) was a Harvard political scientist who wrote partly in response to Fukuyama. **Why they matter:** after 9/11 Huntington's book was widely cited, and after the rise of China and Russia's wars Fukuyama's thesis was widely mocked; knowing what each actually said lets you use them well.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Kuwait, globalisation, terror and crisis",
      blocks: [
        {
          kind: "md",
          md: md`### 1990 to 1991: the invasion and liberation of Kuwait

On **2 August 1990**, Iraqi forces under **Saddam Hussein** invaded and occupied Kuwait. Iraq was deep in debt after its eight-year war with Iran, including to Kuwait and Saudi Arabia; it accused Kuwait of producing too much oil and depressing prices, and of taking oil from the Rumaila field on the border; and it revived the old claim that Kuwait belonged to Iraq.

The timing mattered: with the Cold War ending, the US and the USSR voted together at the UN Security Council for the first time in a major crisis. **Resolution 660** demanded withdrawal; **Resolution 678** (November 1990) authorised "all necessary means" if Iraq had not left by **15 January 1991**. A coalition of about 35 countries, led by the US and including Arab states such as Saudi Arabia, Egypt and Syria, assembled. The air war began on **17 January 1991**, the ground war on 24 February, and **Kuwait was liberated on 26 February 1991**. Retreating Iraqi forces set more than 600 oil wells on fire; the last fires were put out in November 1991.

US President **George H. W. Bush** spoke of a "new world order" in which the UN would work as its founders intended. The occupation and the liberation are central to Kuwaiti memory, and are covered in depth in the module on the Arab and Islamic world.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Saddam Hussein?",
          md: md`**Saddam Hussein** (1937 to 2006) rose in Iraq's Ba'ath Party, which took power in a 1968 coup; he ruled as president from 1979 to 2003. **What was going on:** he invaded Iran in 1980, starting an eight-year war that killed hundreds of thousands and left Iraq in heavy debt; Gulf states, including Kuwait, had lent Iraq money during that war. His regime used chemical weapons against Iranian troops and against Iraqi Kurds (Halabja, 1988). **Why he matters:** the invasion of Kuwait in 1990 was his gamble to solve Iraq's debts and gain oil and a longer coastline. After the 2003 invasion he was captured, tried by an Iraqi court and executed in 2006.`,
        },
        {
          kind: "md",
          md: md`### Globalisation and the rise of China

The 1990s were the high point of **globalisation**: more trade, more cross-border investment and finance, global supply chains, and the internet (the World Wide Web, invented by **Tim Berners-Lee** at CERN in Geneva around 1989 to 1991, went public in the early 1990s). The **World Trade Organization** was founded in 1995.

The biggest single story was **China**. After Mao's death, **Deng Xiaoping** began market reforms in **1978**: farmers could sell surplus crops, special economic zones welcomed foreign investment, and private business slowly grew, while the Communist Party kept political control (it crushed the Tiananmen Square protests in Beijing in June 1989). China grew at around 10 % a year for three decades. Joining the WTO in **December 2001** made it the world's factory. By about 2010 it was the world's second-largest economy. According to the World Bank, the number of people in extreme poverty in China fell by roughly 800 million over four decades, the largest reduction in history.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "GDP of the United States and China, 1990 to 2023 (trillion USD, current prices)",
          xKey: "year",
          xLabel: "Year",
          yLabel: "Trillion USD (current)",
          series: [
            { key: "us", label: "United States" },
            { key: "china", label: "China" },
          ],
          data: [
            { year: "1990", us: 6, china: 0.4 },
            { year: "2000", us: 10.3, china: 1.2 },
            { year: "2010", us: 15, china: 6.1 },
            { year: "2020", us: 21.4, china: 14.7 },
            { year: "2023", us: 27.4, china: 17.8 },
          ],
          caption: "Approximate World Bank figures at market exchange rates, rounded. Measured at purchasing-power parity (adjusting for lower prices in China), China's economy has been larger than the US economy since the mid-2010s, which is why both numbers are quoted in debates.",
        },
        {
          kind: "explain",
          prompt: "Why did joining the World Trade Organization in 2001 accelerate China's rise so much?",
          answer: "WTO membership locked in lower tariffs and guaranteed access to the markets of rich countries, so foreign firms could safely move production to China and sell everywhere. That attracted huge investment and technology, and Chinese factories joined global supply chains at enormous scale. Cheap labour was already there; WTO entry made the arrangement predictable enough for companies to bet on it for decades.",
        },
        {
          kind: "md",
          md: md`### 11 September 2001 and after

On **11 September 2001**, nineteen hijackers from **al-Qaeda**, a militant jihadist network led by **Osama bin Laden**, flew planes into the World Trade Center in New York and the Pentagon near Washington; a fourth plane crashed in Pennsylvania. Nearly **3,000** people were killed. The US launched a "war on terror": it invaded **Afghanistan** in October 2001 to remove the Taliban government that hosted al-Qaeda, and in **March 2003** it led an invasion of **Iraq**, arguing that Saddam Hussein had weapons of mass destruction. **No such weapons were found.** Saddam's regime fell quickly, but the occupation was followed by insurgency and sectarian war; later the group known as ISIS seized large parts of Iraq and Syria (2014) before being defeated territorially by 2019. The Taliban returned to power in Afghanistan in August 2021, as US forces withdrew. Bin Laden was killed by US forces in Pakistan in 2011.`,
        },
        {
          kind: "md",
          md: md`### 2008: the crisis that echoed 1929

In the 2000s, American banks lent heavily for houses, including to borrowers who could not repay (**subprime** mortgages). These loans were packaged into complex securities and sold worldwide, and banks borrowed heavily (high **leverage**) to hold them. When house prices fell from 2006, losses spread through the whole system, and nobody knew which bank held the bad assets. On **15 September 2008** the investment bank **Lehman Brothers** went bankrupt; credit froze around the world.

This time policymakers had studied the 1930s. The US Federal Reserve under **Ben Bernanke**, other central banks and governments rescued banks, guaranteed deposits, cut interest rates to near zero and created money on a vast scale (**quantitative easing**). A depression was avoided, but the **Great Recession** was the deepest downturn since the war, followed by the euro-area debt crisis (2010 to 2012). The bailouts left lasting anger, which many scholars link to the rise of populist politics in the following decade.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the Arab uprisings of 2010 to 2011?",
          md: md`In **December 2010**, a Tunisian street vendor, **Mohamed Bouazizi**, set himself on fire after officials confiscated his goods; protests spread across **Tunisia**, and President Ben Ali fled in January 2011. Mass protests followed in **Egypt** (President Mubarak resigned in February 2011), and in Libya, Yemen, Syria, Bahrain and elsewhere, driven by unemployment, corruption and demands for dignity and political freedom, and spread by satellite television and social media. **Outcomes differed sharply:** Tunisia built a democracy that later came under strain; Egypt's army took power again in 2013; **Libya**, **Yemen** and **Syria** fell into long civil wars with foreign involvement, and Syria's war displaced around half its population. **Why it matters:** the uprisings and their aftermath reshaped the region's politics and the Gulf states' foreign policies. Interpretations, from hope betrayed to warning against instability, vary widely.`,
        },
        {
          kind: "question",
          question: {
            id: "pl13-l05-p1",
            type: "mcq",
            prompt: "What did policymakers do differently in 2008 compared with 1929 to 1933?",
            options: [
              "They let failing banks collapse to restore market discipline",
              "They acted as lenders of last resort, rescued banks, cut rates and expanded the money supply to stop a collapse in money and credit",
              "They returned to the gold standard",
              "They raised tariffs to protect domestic industry",
            ],
            answer: 1,
            explanation: md`The lessons of Friedman and Schwartz and of Keynes were applied: stop the banking collapse, prevent the money supply from shrinking, support demand. Ben Bernanke, a scholar of the Depression, led the Federal Reserve.`,
            concepts: ["pl13.crisis-2008", "pl13.depression-explanations"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Reading today's world with history",
      blocks: [
        {
          kind: "md",
          md: md`### The 2020s: themes, not verdicts

History this recent is not settled, and events since your learning materials were written may have moved on. Hold these themes rather than conclusions:

- **The pandemic (2020 to 2022):** COVID-19 killed millions worldwide (the WHO's excess-death estimates are much higher than reported deaths), shut economies and accelerated remote work and digital services. Governments repeated the 2008 playbook on a bigger scale.
- **Great-power rivalry returns:** Russia annexed **Crimea** in 2014 and launched a full-scale invasion of **Ukraine** on 24 February 2022, the largest war in Europe since 1945. US-China rivalry over trade, technology (chips) and Taiwan has replaced the post-1991 optimism.
- **Israel and Palestine:** the **Oslo Accords** (1993) created the Palestinian Authority and raised hopes of a two-state solution that later faded. On **7 October 2023**, a Hamas-led attack on southern Israel killed about 1,200 people and took around 250 hostages; Israel's war in Gaza that followed killed tens of thousands of Palestinians, according to Gaza's health authorities, and caused a humanitarian catastrophe. The two main narratives (self-defence against terror; collective punishment and occupation) are deeply opposed. State the events and both views; check current sources for later developments.
- **The energy transition:** the **Paris Agreement** (2015) aims to keep warming well below 2 °C; solar power, mostly built with Chinese manufacturing, became one of the cheapest sources of electricity. This is your field: it connects globalisation, China's rise and the future of the oil states.
- **The digital and AI age:** the smartphone (2007) and social media changed politics and attention; generative AI reached the public in late 2022. The full module on technology covers how it works.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Recent numbers move fast",
          md: md`Casualty figures for Gaza, Ukraine and COVID-19 are revised often and are disputed by the parties involved. Use the latest figures from bodies such as the UN, the WHO and recognised research groups, say who produced each figure, and say "as of" a date.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"Fukuyama said history would stop."** He said the competition of big ideas about government might be over; events would continue.
- **"The 2003 Iraq war was about 9/11."** Iraq had no operational link to the 9/11 attacks; the stated case was weapons of mass destruction, which were not found.
- **Treating 1991 as only American.** Kuwait's liberation was authorised by the UN and involved Arab and other states; it was a moment when the Security Council worked as designed.
- **Recency bias.** The latest crisis always feels like the biggest. Compare it with the chain: 1914, 1929, 1939, 1973, 1991, 2008.`,
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague in two minutes how the world changed between 1989 and 2008: why the Soviet Union fell, why China rose, and why 2008 was handled differently from 1929.",
          keyPoints: [
            "The Soviet economy stagnated, and Gorbachev's openness and reforms removed the props of the system; Eastern Europe left in 1989 and the USSR dissolved in December 1991.",
            "The US became the sole superpower and globalisation accelerated: trade, finance, supply chains and the internet.",
            "China's market reforms from 1978 and WTO entry in 2001 made it the world's factory and the second-largest economy, lifting hundreds of millions out of poverty.",
            "In 2008 a US housing and banking bubble burst and Lehman Brothers failed, freezing credit worldwide.",
            "Policymakers who had studied 1929 rescued banks and expanded money and credit, so a depression was avoided, though the recession was deep and left political anger.",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl13-l05-p2",
            type: "short",
            prompt: md`Write a 150 to 200 word paragraph for a young Kuwaiti audience (for example a university talk) titled "Five dates that made the world we live in, 1990 to today". Choose five dates from this lesson, give one sentence each on what happened and one on why it still matters, and keep a neutral tone on contested events.`,
            rubric: [
              "Chooses five well-anchored dates from the lesson (for example 1990 to 1991, 2001, 2008, 2020, 2022) with correct events.",
              "For each, states a consequence that still matters, not just the event.",
              "Includes Kuwait's invasion and liberation with correct dates and context (UN authorisation, coalition).",
              "Neutral on contested questions (Iraq 2003, Ukraine, Gaza) while stating facts plainly.",
              "Engaging and clear for a young audience; within length.",
            ],
            modelAnswer: md`"**1990 to 1991:** Iraq invaded Kuwait on 2 August 1990, and a UN-authorised coalition liberated it on 26 February 1991; it showed that after the Cold War the Security Council could act, and it shaped Kuwait's security ties to this day. **December 1991:** the Soviet Union dissolved, leaving one superpower and opening the way for globalisation. **2001:** al-Qaeda's attacks on 11 September led to wars in Afghanistan and Iraq whose consequences, from refugees to new armed groups, still shape our region; the same year China joined the WTO and became the world's factory. **2008:** the collapse of Lehman Brothers set off the worst financial crisis since 1929; governments prevented a depression, but anger at bailouts fed populist politics. **2022:** Russia's full-scale invasion of Ukraine brought large-scale war back to Europe and shook energy markets, while ChatGPT brought AI into daily life. Each date is a reminder that history did not end in 1991."`,
            explanation: md`Strong answers pair each event with a consequence and include Kuwait's own anchor date.`,
            concepts: ["pl13.gulf-war-1991", "pl13.end-of-cold-war", "pl13.war-on-terror", "pl13.crisis-2008", "pl13.globalisation"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl02.black-swan", note: "9/11, 2008 and the pandemic are often called black swans; whether they were truly unforeseeable is itself a useful debate." },
        { kind: "sources", refs: ["pl13-r1", "pl13-r8", "pl13-r9"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl13-l05-q1",
      type: "order",
      prompt: "Order these events, oldest first.",
      items: [
        "The Berlin Wall is opened",
        "Iraq invades Kuwait",
        "The Soviet Union dissolves",
        "China joins the World Trade Organization",
        "Lehman Brothers goes bankrupt",
        "Russia launches its full-scale invasion of Ukraine",
      ],
      explanation: md`November 1989, August 1990, December 1991, December 2001, September 2008, February 2022.`,
      concepts: ["pl13.end-of-cold-war", "pl13.gulf-war-1991", "pl13.globalisation", "pl13.crisis-2008"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl13-l05-q2",
      type: "mcq",
      prompt: "Why could the UN Security Council authorise force against Iraq in 1990 when it had been paralysed for most of the Cold War?",
      options: [
        "Because Iraq was not a UN member",
        "Because the US and the USSR, now cooperating at the end of the Cold War, did not block each other",
        "Because China had left the Security Council",
        "Because the General Assembly overruled the vetoes",
      ],
      answer: 1,
      explanation: md`For decades each superpower vetoed actions against its interests. In 1990 Gorbachev's USSR voted with the US (China abstained on Resolution 678), so the Council could act as designed.`,
      concepts: ["pl13.gulf-war-1991", "pl13.end-of-cold-war"],
      difficulty: 2,
    },
    {
      id: "pl13-l05-q3",
      type: "mcq",
      prompt: "Which statement best represents Huntington's 'clash of civilizations' thesis?",
      options: [
        "Liberal democracy is the end point of ideological evolution",
        "After the Cold War, the main conflicts would run along cultural and civilisational lines",
        "Trade between democracies prevents all wars",
        "The US and China are bound to go to war",
      ],
      answer: 1,
      explanation: md`The first option is Fukuyama. Huntington argued that culture and civilisation would replace ideology as the main fault lines; critics point out that most conflicts since have been within civilisations.`,
      concepts: ["pl13.end-of-history-debate"],
      difficulty: 1,
    },
    {
      id: "pl13-l05-q4",
      type: "multi",
      prompt: "Which were causes of the 2008 financial crisis? (Select all that apply.)",
      options: [
        "Risky (subprime) mortgage lending during a US housing boom",
        "Mortgages packaged into complex securities sold worldwide",
        "Banks operating with high leverage",
        "The return of the gold standard",
        "The oil embargo by Arab producers",
      ],
      answer: [0, 1, 2],
      explanation: md`Bad loans, securitisation that spread them and hid where the risk sat, and high leverage that turned losses into failures. Gold and an oil embargo belong to other crises.`,
      concepts: ["pl13.crisis-2008"],
      difficulty: 1,
    },
    {
      id: "pl13-l05-q5",
      type: "mcq",
      prompt: "What was the main stated justification for the 2003 invasion of Iraq, and what was found?",
      options: [
        "Iraq's role in 9/11; documents proving the link were found",
        "Weapons of mass destruction; no such weapons were found",
        "Iraq's invasion of Kuwait; Kuwaiti territory was recovered",
        "Oil theft; stolen oil was recovered",
      ],
      answer: 1,
      explanation: md`The case rested on claimed weapons programmes; post-war inspections found no stockpiles. Iraq had no operational link to 9/11.`,
      concepts: ["pl13.war-on-terror"],
      difficulty: 1,
    },
    {
      id: "pl13-l05-q6",
      type: "decision",
      prompt: md`A friend says: "Fukuyama was an idiot: he said history ended in 1989, and look at the world now." Your best reply?`,
      options: [
        { text: "Agree: he was obviously wrong.", score: 0.2, feedback: "This repeats the caricature; he did not say events would stop." },
        { text: "Explain that he meant the competition of big ideas about how to govern, that no rival ideology with universal appeal has replaced liberal democracy, but that China's authoritarian success and democratic backsliding are serious challenges to his thesis.", score: 1, feedback: "Accurate on what he said, fair on what supports it, and clear on the strongest objections." },
        { text: "Defend him completely: everything since has proved him right.", score: 0.2, feedback: "Overcorrects: authoritarian China's rise and democratic retreat are real problems for the thesis." },
      ],
      explanation: md`State what the thinker actually said, then give the strongest evidence for and against. That is how you discuss any big framework.`,
      concepts: ["pl13.end-of-history-debate"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl13-l05-f1", front: "Why did the Soviet Union collapse in 1991? (the core mechanism)", back: "A stagnating economy plus Gorbachev's openness and reforms removed the system's props, and he would not use force to hold it together.", concepts: ["pl13.end-of-cold-war"] },
    { id: "pl13-l05-f2", front: "Glasnost and perestroika: what do they mean?", back: "Glasnost: openness (free discussion). Perestroika: restructuring of the economy. Gorbachev's reforms from 1985.", concepts: ["pl13.end-of-cold-war"] },
    { id: "pl13-l05-f3", front: "Iraq's invasion of Kuwait: date, and date of liberation", back: "Invaded 2 August 1990; liberated 26 February 1991.", concepts: ["pl13.gulf-war-1991"] },
    { id: "pl13-l05-f4", front: "Which UN resolution authorised force to liberate Kuwait?", back: "Resolution 678 (November 1990): 'all necessary means' if Iraq had not withdrawn by 15 January 1991.", concepts: ["pl13.gulf-war-1991"] },
    { id: "pl13-l05-f5", front: "What did China's WTO entry in 2001 change?", back: "It guaranteed access to world markets, so foreign firms moved production to China at scale: China became the world's factory.", concepts: ["pl13.globalisation"] },
    { id: "pl13-l05-f6", front: "Fukuyama's 'end of history' in one sentence", back: "Liberal democracy may be the end point of humanity's ideological evolution (1989), not the end of events.", concepts: ["pl13.end-of-history-debate"] },
    { id: "pl13-l05-f7", front: "Strongest objection to Huntington's clash of civilisations", back: "Most conflicts since have been within civilisations, and civilisations are not single actors.", concepts: ["pl13.end-of-history-debate"] },
    { id: "pl13-l05-f8", front: "What happened on 11 September 2001?", back: "Al-Qaeda hijackers attacked New York and Washington, killing nearly 3,000 people.", concepts: ["pl13.war-on-terror"] },
    { id: "pl13-l05-f9", front: "What event turned the 2008 crisis into a global panic?", back: "The bankruptcy of Lehman Brothers on 15 September 2008.", concepts: ["pl13.crisis-2008"] },
    { id: "pl13-l05-f10", front: "Why was 2008 not another Great Depression?", back: "Central banks and governments, having studied 1929, rescued banks and stopped money and credit from collapsing.", concepts: ["pl13.crisis-2008"] },
    { id: "pl13-l05-f11", front: "Which came first: the Arab uprisings or the 2008 crisis?", back: "The 2008 crisis; the uprisings began in Tunisia in December 2010.", concepts: ["pl13.war-on-terror"] },
    { id: "pl13-l05-f12", front: "In your energy work: how does China's rise show up?", back: "Most of the world's solar panels are made in China, which drove solar costs down; supply chains and prices depend on it.", concepts: ["pl13.globalisation"] },
  ],
};

export default lesson;
