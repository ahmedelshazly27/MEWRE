import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl13-l04",
  title: "The Cold War, decolonisation and the oil age, 1945 to 1989",
  summary:
    "The rivalry between the United States and the Soviet Union, from the iron curtain to the Cuban missile crisis and nuclear deterrence; the end of the European empires and the birth of new states; the creation of Israel and the Arab-Israeli wars, told through both main narratives; Nasser, Suez and Arab nationalism; Kuwait's independence in 1961; and the oil age: OPEC, the 1973 embargo, nationalisation and the Iranian revolution.",
  minutes: 35,
  takeaway:
    "For forty years two nuclear superpowers competed without fighting each other directly, while empires dissolved into new states and the oil producers, Kuwait among them, took control of their oil and gained real power over the world economy.",
  apply:
    "This week, pick one country in the news and find its year of independence and from whom. In one sentence, link today's story to that history (for example a border, a language, or a rivalry). Note whether it changed how you read the news.",
  objectives: [
    "You can explain how the Cold War began, what containment and nuclear deterrence meant, and why the Cuban missile crisis was the closest call.",
    "You can describe decolonisation, its timing and its legacies, including partition in India and Palestine.",
    "You can state the main events of the Arab-Israeli conflict from 1947 to 1979 and the two main narratives, neutrally.",
    "You can explain the rise of producer power in oil (OPEC, 1973, nationalisation, 1979) and Kuwait's place in it.",
  ],
  concepts: [
    { id: "pl13.cold-war", name: "The Cold War and containment", description: "The rivalry from about 1947 to 1991 between the US-led West and the Soviet-led East: ideological, economic and military, fought through alliances, arms races and proxy wars, but never directly between the superpowers. US strategy was containment: stopping Soviet expansion without war.", competency: "pl-history", related: ["pl13.deterrence", "pl13.postwar-order"] },
    { id: "pl13.deterrence", name: "Nuclear deterrence and mutually assured destruction", description: "Once both sides could destroy each other even after being attacked first, neither could win a nuclear war; the fear of escalation restrained them, most dramatically in the Cuban missile crisis of October 1962.", competency: "pl-history", related: ["pl13.cold-war", "pl06.chicken", "pl06.credible-commitment"] },
    { id: "pl13.decolonisation", name: "Decolonisation", description: "The end of the European empires after 1945: India and Pakistan (1947), most of Africa around 1960, Algeria (1962), the Gulf states (1961 to 1971); often with partition, war or contested borders.", competency: "pl-history", related: ["pl13.mandates", "pl13.arab-israeli"] },
    { id: "pl13.arab-israeli", name: "The Arab-Israeli conflict, 1947 to 1979", description: "The UN partition plan (1947), the creation of Israel and the 1948 war (Israel's independence; for Palestinians, the Nakba), Suez (1956), the Six-Day War (1967), the October War (1973) and the Egypt-Israel peace (1979).", competency: "pl-history", related: ["pl13.wartime-promises", "pl13.decolonisation"] },
    { id: "pl13.oil-age", name: "The oil age and producer power", description: "OPEC (founded 1960 by Iran, Iraq, Kuwait, Saudi Arabia and Venezuela); the 1973 embargo that quadrupled prices; nationalisation of the oil companies in the 1970s; and the 1979 Iranian revolution's second price shock.", competency: "pl-history", related: ["pl13.pearls-to-oil", "pl13.arab-israeli"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Two superpowers and the end of empires",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`You work in the sector that the oil age created. Kuwait's independence, its wealth, its alliances and the Ministry itself grew out of the decades in this lesson. And the arguments people still have, about Palestine, about Iran, about American power in the Gulf, are rooted here. This lesson gives you the sequence and both sides of each argument.`,
        },
        {
          kind: "timeline",
          title: "Forty-five years in ten moments",
          events: [
            { year: 1947, label: "India and Pakistan independent", detail: "British India is partitioned (August); the Truman Doctrine starts containment." },
            { year: 1948, label: "Israel founded; the Nakba", detail: "Israel declares independence (14 May); war follows and about 700,000 Palestinians flee or are expelled." },
            { year: 1956, label: "Suez crisis", detail: "Britain, France and Israel attack Egypt after Nasser nationalises the canal; US and Soviet pressure forces them out." },
            { year: 1960, label: "OPEC founded", detail: "In Baghdad, by Iran, Iraq, Kuwait, Saudi Arabia and Venezuela; also the 'Year of Africa'." },
            { year: 1961, label: "Kuwait independent", detail: "19 June: the 1899 agreement with Britain ends." },
            { year: 1962, label: "Cuban missile crisis", detail: "Thirteen days in October when the superpowers came closest to nuclear war." },
            { year: 1967, label: "Six-Day War", detail: "Israel takes the West Bank, East Jerusalem, Gaza, Sinai and the Golan Heights." },
            { year: 1973, label: "October War; oil embargo", detail: "Arab producers cut supply and embargo the US; oil prices roughly quadruple." },
            { year: 1979, label: "Iranian revolution; Afghanistan", detail: "The Shah falls; the USSR invades Afghanistan in December." },
            { year: 1989, label: "Berlin Wall falls", detail: "9 November: Eastern Europe's communist regimes collapse within months." },
          ],
          caption: "Anchor dates: 1947 to 1948, 1962, 1973, 1989.",
        },
        {
          kind: "md",
          md: md`### The world before: allies become rivals

In 1945 the US and the USSR were allies who had just defeated Germany together. Within three years they were enemies. Their systems were opposite: the US a capitalist democracy, the USSR a one-party communist state. The Soviet army occupied Eastern Europe and installed communist governments there; the US saw this as the start of expansion and feared communist parties in a ruined Western Europe. In March 1946, in Fulton, Missouri, **Churchill** gave the period its image: "From Stettin in the Baltic to Trieste in the Adriatic, an iron curtain has descended across the Continent."

**Containment** became US strategy: stop Soviet influence from spreading, without fighting the USSR directly, and wait for its system to weaken. Its tools were the **Truman Doctrine** (1947, aid to Greece and Turkey), the **Marshall Plan** (1948, about 13 billion USD to rebuild Western Europe), and the **NATO** alliance (1949). The USSR answered with its own bloc and, in 1955, the **Warsaw Pact**. In 1949 two shocks hit Washington: the Soviets tested an atomic bomb, and **Mao Zedong's** communists won China's civil war.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Truman, Kennan and Mao?",
          md: md`**Harry Truman** (US president 1945 to 1953) turned the wartime alliance into a confrontation with Moscow. **George Kennan**, an American diplomat in Moscow, argued in his "Long Telegram" (1946) and an anonymous 1947 article signed "X" that Soviet expansion should be met with patient, firm **containment**, and that the Soviet system would eventually mellow or break. **Mao Zedong** (1893 to 1976) led the Chinese Communist Party to victory in 1949 after decades of civil war and war against Japan, and founded the People's Republic of China. His later campaigns, the Great Leap Forward (whose famine of 1959 to 1961 killed tens of millions) and the Cultural Revolution (1966 to 1976), devastated China. **Why they matter:** containment framed US policy for forty years, and Mao's China became the third pole of the Cold War.`,
        },
        {
          kind: "md",
          md: md`### A cold war with hot edges

The superpowers never fought each other directly. Instead they fought through others: the **Korean War** (1950 to 1953, which ended in a ceasefire on roughly the starting line), the **Vietnam War** (US combat troops from 1965 to 1973; the communist North took Saigon in 1975), and the Soviet war in **Afghanistan** (1979 to 1989), where the US, Saudi Arabia and Pakistan backed the mujahideen. Both sides armed allies and overthrew governments they disliked, for example the US and Britain in Iran in 1953 and the USSR in Hungary in 1956 and Czechoslovakia in 1968.

What kept the peace between the two giants was the bomb. By the 1960s each side could destroy the other even after being hit first. This is **mutually assured destruction** (MAD): a nuclear war could not be won, so neither side could rationally start one. It made the world more dangerous in one way (a mistake could end civilisation) and more stable in another (the big war never came).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Cuban missile crisis?",
          md: md`In **October 1962**, US spy planes found Soviet nuclear missiles being installed in **Cuba**, 150 km from Florida, where **Fidel Castro's** revolution (1959) had made the island a Soviet ally. **John F. Kennedy** (US president 1961 to 1963) rejected an immediate air strike and imposed a naval "quarantine". **Nikita Khrushchev** (Soviet leader 1953 to 1964) had sent the missiles partly to protect Cuba and partly to balance American missiles near the USSR, in Turkey. After thirteen tense days, Khrushchev agreed to remove the missiles in exchange for a public US pledge not to invade Cuba and a secret promise to remove US missiles from Turkey. **Why it matters:** it was the closest the world came to nuclear war, and it led to the Moscow-Washington hotline (1963) and the first arms-control treaties.`,
        },
        {
          kind: "explain",
          prompt: "Why did nuclear weapons make a direct war between the US and the USSR less likely, but proxy wars more common?",
          answer: "Once both sides could destroy each other even after a first strike, any direct war risked escalating to mutual annihilation, so neither could rationally start one. But the rivalry did not stop: it moved to places where the risk of escalation was lower, such as Korea, Vietnam, Angola and Afghanistan, where each side backed allies rather than fighting itself. Deterrence capped the conflict at the top and pushed it down to the periphery.",
        },
        { kind: "xref", to: "pl06.chicken", note: "The Cuban missile crisis is the classic real-world game of chicken: each side needed the other to swerve, and both needed a face-saving way to do it." },
        {
          kind: "md",
          md: md`### Decolonisation: from about 50 to over 150 states

In 1945 the UN had 51 members; by 1965 it had more than doubled. Europe's empires dissolved within a generation, because the war had exhausted Britain, France and the Netherlands, nationalist movements had grown, and both superpowers opposed old-style colonies.

- **India and Pakistan, August 1947:** British India was partitioned along religious lines into a Hindu-majority India and a Muslim-majority Pakistan. Mass migration and communal killing followed.
- **South-East Asia:** Indonesia won independence from the Netherlands (1945 to 1949); France was defeated in Vietnam (1954).
- **Africa:** Ghana led in 1957; in **1960** seventeen African countries became independent. **Algeria** won independence from France in 1962 after a war of eight years.
- **The Gulf:** Kuwait (1961); Bahrain, Qatar and the United Arab Emirates (1971) after Britain announced in 1968 that it would withdraw its forces east of Suez.

Many new states joined the **Non-Aligned Movement** (founded at Belgrade in 1961, after the Bandung conference of 1955), led by figures such as **Jawaharlal Nehru** of India, **Gamal Abdel Nasser** of Egypt and **Sukarno** of Indonesia, refusing to pick a Cold War side, at least officially.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Partition of India: numbers",
          md: md`Estimates of deaths in the violence around the 1947 partition range from about 200,000 to 2 million, and about 10 to 20 million people were displaced (around 15 million is often quoted). Give the range rather than a single number.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "The Middle East and the oil age",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "What happened in Palestine in 1947 to 1949?",
          md: md`Britain, unable to reconcile Jewish and Arab demands and facing an insurgency, handed the Palestine mandate to the UN. **On 29 November 1947** the UN General Assembly voted for a **partition plan** (Resolution 181): a Jewish state, an Arab state and an international Jerusalem. The Jewish leadership accepted it; the Arab leadership and Arab states rejected it, arguing that the Arab majority was being denied self-determination. Civil war followed. **On 14 May 1948**, as the mandate ended, **David Ben-Gurion** declared the State of Israel; neighbouring Arab states attacked. By the 1949 armistices Israel held more territory than the plan had given it, Jordan held the West Bank and East Jerusalem, and Egypt held Gaza. **About 700,000 Palestinians** fled or were expelled and were not allowed to return. In the following years, several hundred thousand Jews left or were driven from Arab countries, most of them to Israel.`,
        },
        {
          kind: "md",
          md: md`### Two narratives of the same events

| | The main Israeli narrative | The main Palestinian narrative |
|---|---|---|
| **1948** | The **War of Independence**: a people returning to its ancestral homeland after the Holocaust, accepting partition and surviving an attack by several Arab armies | The **Nakba** ("catastrophe"): a people dispossessed of its land, villages emptied and destroyed, and refugees denied return |
| **Refugees** | Arabs left largely because of the war and calls by Arab leaders; Jews expelled from Arab countries were absorbed by Israel | Many were expelled or fled massacres and fear; their right of return is recognised in UN General Assembly Resolution 194 (1948) |
| **1967** | A defensive war of survival against an imminent Arab attack | The start of the **occupation** of the West Bank, East Jerusalem and Gaza |

Since the opening of archives in the 1980s, historians (including Israeli "new historians" such as **Benny Morris**) have shown that both flight and expulsion happened, varying by place and time; how much was planned remains debated. You do not need to choose a narrative to state the events: partition plan, rejection and acceptance, war, independence and dispossession, refugees on both sides, the 1967 occupation.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Gamal Abdel Nasser, and what was Suez?",
          md: md`**Gamal Abdel Nasser** (1918 to 1970) was one of the **Free Officers** who overthrew Egypt's monarchy in 1952; he led Egypt from 1954 until his death. He championed **Arab nationalism**: Arab unity, independence from the old colonial powers and state-led development. **In July 1956** he nationalised the **Suez Canal Company**, owned mainly by British and French shareholders, to fund the Aswan High Dam. In October and November, Israel, Britain and France attacked Egypt by secret arrangement. The **United States** and the **USSR** both demanded withdrawal, and the invaders gave way. **Why it matters:** Suez marked the end of Britain and France as independent great powers in the region and made Nasser a hero across the Arab world, inspiring revolutions such as Iraq's in 1958, until the defeat of 1967.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Kuwait in 1961: independence and the first Iraqi claim",
          md: md`**On 19 June 1961** Kuwait and Britain exchanged notes ending the 1899 agreement, and Kuwait became fully independent under **Sheikh Abdullah Al-Salim Al-Sabah**. Days later, Iraq's ruler **Abd al-Karim Qasim**, who had taken power in the 1958 revolution, claimed Kuwait as part of Iraq. At Kuwait's request British troops landed in July 1961; Kuwait joined the **Arab League**, and an Arab League force replaced the British later that year. A Soviet veto delayed Kuwait's UN membership until **1963**. The constitution followed in **November 1962**. **Why it matters:** the 1961 claim foreshadowed 1990. The full Kuwait story is in the module on the Arab and Islamic world.`,
        },
        {
          kind: "md",
          md: md`### The oil age: from the companies to the producers

Until the 1960s, oil in the Middle East was produced by a few Western companies under concessions signed in the 1920s and 1930s. The companies set the "posted price" and paid the host governments royalties and, from about 1950, a 50-50 share of profits. When the companies cut posted prices in 1959 and 1960 without consulting anyone, producers reacted: in **September 1960**, at a conference in **Baghdad**, **Iran, Iraq, Kuwait, Saudi Arabia and Venezuela** founded **OPEC**, the Organization of the Petroleum Exporting Countries.

The balance of power shifted in the early 1970s, as American production peaked and world demand kept rising. Then war turned power into a weapon. During the **October War of 1973**, when Egypt and Syria attacked Israel to regain the territories lost in 1967, the Arab oil producers (through **OAPEC**, the Arab producers' group) cut output and embargoed the United States and the Netherlands for supporting Israel. The posted price of oil rose from about 3 USD to nearly 12 USD a barrel within months. In the same decade the producers took ownership of their oil: Kuwait took 60 % of the Kuwait Oil Company in 1974 and full control in 1975; Saudi Arabia completed its takeover of Aramco by 1980.

The **Iranian revolution** of 1979 brought a second shock, and prices more than doubled again.`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "Crude oil price, annual average, 1970 to 1990 (USD per barrel, money of the day)",
          xKey: "year",
          xLabel: "Year",
          yLabel: "USD per barrel (nominal)",
          series: [{ key: "price", label: "Crude price" }],
          data: [
            { year: "1970", price: 1.8 },
            { year: "1972", price: 2.5 },
            { year: "1973", price: 3.3 },
            { year: "1974", price: 11.6 },
            { year: "1978", price: 14 },
            { year: "1979", price: 31.6 },
            { year: "1980", price: 36.8 },
            { year: "1985", price: 27.6 },
            { year: "1986", price: 14.4 },
            { year: "1990", price: 23.7 },
          ],
          caption: "Approximate figures from the BP Statistical Review historical series (Arabian Light to 1983, Brent after). Note the two shocks (1973 to 1974 and 1979 to 1980) and the collapse of 1986, when Saudi Arabia stopped cutting output to defend prices.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were the Shah and Khomeini?",
          md: md`**Mohammad Reza Pahlavi**, the Shah of Iran (ruled 1941 to 1979), regained power in **1953** after a coup, backed by the American CIA and British intelligence, against the elected prime minister **Mohammad Mosaddegh**, who had nationalised Iran's oil in 1951. The Shah modernised rapidly with oil money but ruled through a feared secret police. **Ayatollah Ruhollah Khomeini** (1902 to 1989), a senior Shia cleric exiled in 1964, led the opposition from abroad. **In 1979** mass protests forced the Shah out; Khomeini returned and founded the **Islamic Republic**. Students seized the US embassy and held American hostages for 444 days. **Why it matters:** the revolution changed the Gulf's balance of power, triggered the second oil shock, and was followed by the **Iran-Iraq war** (1980 to 1988), during which Kuwait backed Iraq financially and in 1987 had some of its tankers reflagged under US protection.`,
        },
        {
          kind: "flow",
          title: "How oil became power",
          steps: [
            { label: "Concessions to Western companies", detail: "1920s to 1950s: companies set prices and output" },
            { label: "Price cuts and OPEC", detail: "1959 to 1960: producers unite in Baghdad" },
            { label: "Tight market", detail: "Early 1970s: demand rising, US output peaking" },
            { label: "1973 embargo", detail: "War plus supply cuts: prices roughly quadruple" },
            { label: "Nationalisation", detail: "1970s: producers own their oil (Kuwait 1975)" },
            { label: "Oil states", detail: "Sovereign funds, welfare states, new global influence" },
          ],
        },
        {
          kind: "explain",
          prompt: "Why did the 1973 embargo work as a weapon when earlier attempts to use oil as leverage (for example in 1967) had little effect?",
          answer: "Because the market had changed. In 1967 the US still had spare production capacity and could make up for lost Arab supply. By 1973 American output had peaked, world demand was growing fast and there was little spare capacity outside the Gulf, so a cut by Arab producers could not be replaced. The same action has very different power depending on how tight the market is, which is why spare capacity is still watched closely today.",
        },
        {
          kind: "question",
          question: {
            id: "pl13-l04-p1",
            type: "order",
            prompt: "Order these Middle East events, oldest first.",
            items: [
              "The UN votes for the partition of Palestine",
              "Nasser nationalises the Suez Canal Company",
              "OPEC is founded in Baghdad",
              "Kuwait becomes independent",
              "The Six-Day War",
              "The Arab oil embargo",
              "The Iranian revolution",
            ],
            explanation: md`1947, 1956, 1960, 1961, 1967, 1973, 1979.`,
            concepts: ["pl13.arab-israeli", "pl13.oil-age"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using this period well",
      blocks: [
        {
          kind: "md",
          md: md`### So what for today

- **Your sector's origin story.** Kuwait's welfare state, its sovereign funds (the Kuwait Investment Office in London dates from 1953, the Reserve Fund for Future Generations from 1976) and its ministry-led energy system grew from the oil age.
- **Spare capacity is power.** 1973 worked because the market was tight. Analysts still watch OPEC's spare capacity and US shale output for the same reason.
- **Alliances in the Gulf.** The US security role in the Gulf grew from the British withdrawal (1971), the Iranian revolution (1979) and the tanker war (1987), long before 1990.
- **Decolonisation's borders.** Partition lines (India and Pakistan, Palestine) and colonial borders (Africa, the Gulf) still drive conflicts and disputes.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **Telling only one narrative of 1948 or 1967.** State the events, then say how each side remembers them.
- **"OPEC caused the 1973 shock."** It was the Arab producers' group acting during the October War, in an already tight market; non-Arab OPEC members such as Iran and Venezuela did not join the embargo.
- **"The Cold War was peaceful."** Peaceful between the superpowers; millions died in Korea, Vietnam, Afghanistan and elsewhere.
- **"Kuwait became independent in 1990."** Independence was 1961; 1990 to 1991 was the invasion and liberation.`,
        },
        {
          kind: "question",
          question: {
            id: "pl13-l04-p2",
            type: "short",
            prompt: md`A visiting European engineer asks you over dinner: "Why do people in the Gulf see the 1970s as such a turning point?" Write a 120 to 170 word answer covering independence, OPEC, 1973 and nationalisation, with at least one specific Kuwaiti fact.`,
            rubric: [
              "Explains that the oil had been controlled by Western companies under old concessions.",
              "Mentions OPEC's founding (1960, Baghdad, with Kuwait among the five founders).",
              "Explains the 1973 embargo and price jump (roughly fourfold) and why it worked (tight market).",
              "Describes nationalisation, with Kuwait's takeover of KOC (1974 to 1975) or the Gulf's independence (Kuwait 1961; Bahrain, Qatar, UAE 1971).",
              "Links it to today's Gulf states (welfare, investment funds, global influence) without exaggeration.",
            ],
            modelAnswer: md`"Until the 1960s, the oil under our feet was produced by Western companies under concessions from the 1930s; they decided prices and output and paid us a share. Kuwait became independent in 1961 and, a year earlier, had been one of the five founders of OPEC in Baghdad, but power only really shifted in the 1970s. By then the world market was tight, because American production had peaked. When the Arab producers cut supply during the 1973 war, the price roughly quadrupled within months. In the same years the producers took ownership: Kuwait took 60 % of the Kuwait Oil Company in 1974 and all of it in 1975. Within a decade, states that had lived from pearling and trade a generation earlier were funding welfare systems, building sovereign funds and being courted by the great powers. That is why the 1970s feel like the moment the Gulf took control of its own future."`,
            explanation: md`A strong answer explains the shift of control from companies to states and why 1973 worked, with precise Kuwaiti anchors.`,
            concepts: ["pl13.oil-age", "pl13.decolonisation"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl13-r7", "pl13-r8", "pl13-r10"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl13-l04-q1",
      type: "mcq",
      prompt: "What was containment?",
      options: [
        "The Soviet policy of building a buffer zone in Eastern Europe",
        "The US strategy of stopping the spread of Soviet influence without direct war, waiting for the Soviet system to weaken",
        "The UN policy of keeping refugees in camps",
        "An arms-control treaty of 1963",
      ],
      answer: 1,
      explanation: md`Associated with George Kennan (1946 to 1947), containment guided US policy from the Truman Doctrine to the end of the Cold War.`,
      concepts: ["pl13.cold-war"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl13-l04-q2",
      type: "mcq",
      prompt: "How was the Cuban missile crisis resolved?",
      options: [
        "A US air strike destroyed the missiles",
        "The USSR removed its missiles in exchange for a US pledge not to invade Cuba and a secret promise to remove US missiles from Turkey",
        "The UN took control of Cuba",
        "Castro was overthrown",
      ],
      answer: 1,
      explanation: md`Both leaders needed a way to back down; the secret Turkey deal gave Khrushchev something in return while Kennedy appeared firm.`,
      concepts: ["pl13.deterrence"],
      difficulty: 2,
    },
    {
      id: "pl13-l04-q3",
      type: "mcq",
      prompt: "Which countries founded OPEC in 1960?",
      options: [
        "Saudi Arabia, the UAE, Qatar, Oman and Bahrain",
        "Iran, Iraq, Kuwait, Saudi Arabia and Venezuela",
        "Saudi Arabia, Iran, Libya, Nigeria and Algeria",
        "The US, Britain, Kuwait, Iraq and Iran",
      ],
      answer: 1,
      explanation: md`The five founders met in Baghdad in September 1960. Others, such as Qatar, Libya, the UAE and Nigeria, joined later.`,
      concepts: ["pl13.oil-age"],
      difficulty: 1,
    },
    {
      id: "pl13-l04-q4",
      type: "mcq",
      prompt: "Why was the 1973 oil embargo so effective?",
      options: [
        "OPEC controlled all of the world's oil",
        "The market was tight: US production had peaked, demand was rising and there was little spare capacity elsewhere",
        "The US had no oil of its own",
        "Europe had banned coal",
      ],
      answer: 1,
      explanation: md`The same cut in a market with spare capacity (as in 1967) had little effect. Power depends on the balance of supply and demand.`,
      concepts: ["pl13.oil-age"],
      difficulty: 2,
    },
    {
      id: "pl13-l04-q5",
      type: "multi",
      prompt: "Which statements about 1947 to 1949 in Palestine are accurate? (Select all that apply.)",
      options: [
        "The UN General Assembly voted for a partition plan in November 1947.",
        "The Jewish leadership accepted the plan and the Arab leadership rejected it.",
        "About 700,000 Palestinians fled or were expelled.",
        "The 1949 armistice lines gave Israel exactly the territory in the partition plan.",
        "Palestinians call these events the Nakba.",
      ],
      answer: [0, 1, 2, 4],
      explanation: md`The armistice lines gave Israel more territory than the plan. The other statements are accurate and accepted by historians across narratives, even though they disagree on causes and responsibility.`,
      concepts: ["pl13.arab-israeli"],
      difficulty: 2,
    },
    {
      id: "pl13-l04-q6",
      type: "decision",
      prompt: md`In a mixed group (some colleagues sympathetic to Israel, most to the Palestinians), someone asks you to "explain 1948 in one minute". What is the best approach?`,
      options: [
        { text: "Give the events (partition plan, acceptance and rejection, independence, war, refugees) and then say how each side remembers it.", score: 1, feedback: "This is neutral, accurate and respectful to everyone present, and lets people draw their own conclusions." },
        { text: "Tell the story only as the majority in the room sees it.", score: 0.3, feedback: "It pleases the room but is incomplete, and it is not what a well-read person should do." },
        { text: "Refuse, saying it is too political.", score: 0.4, feedback: "Sometimes wise, but you can give the facts without taking a side." },
      ],
      explanation: md`Facts first, then narratives, is the method for any contested history.`,
      concepts: ["pl13.arab-israeli"],
      difficulty: 2,
    },
    {
      id: "pl13-l04-q7",
      type: "mcq",
      prompt: "What happened immediately after Kuwait's independence in June 1961?",
      options: [
        "Saudi Arabia claimed Kuwait",
        "Iraq's ruler Qasim claimed Kuwait; British troops and then an Arab League force deployed at Kuwait's request",
        "Kuwait joined the United Nations the same week",
        "Kuwait nationalised its oil company",
      ],
      answer: 1,
      explanation: md`Qasim's claim led to British deployment and then an Arab League force. UN membership came in 1963, after a Soviet veto; nationalisation came in 1974 to 1975.`,
      concepts: ["pl13.decolonisation"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl13-l04-f1", front: "Cold War: what was containment, and who is linked to it?", back: "The US strategy of stopping Soviet expansion without direct war; George Kennan (1946 to 1947).", concepts: ["pl13.cold-war"] },
    { id: "pl13-l04-f2", front: "Mutually assured destruction (MAD) in one sentence", back: "When each side can destroy the other even after being hit first, nuclear war cannot be won, so neither starts it.", concepts: ["pl13.deterrence"] },
    { id: "pl13-l04-f3", front: "Why were there many proxy wars in the Cold War?", back: "Nuclear deterrence made direct war too dangerous, so the rivalry moved to wars fought by or through allies.", concepts: ["pl13.deterrence"] },
    { id: "pl13-l04-f4", front: "Cuban missile crisis: year and outcome", back: "October 1962: Soviet missiles removed for a US no-invasion pledge and a secret removal of US missiles from Turkey.", concepts: ["pl13.deterrence"] },
    { id: "pl13-l04-f5", front: "Why did Europe's empires collapse so quickly after 1945?", back: "The war exhausted the colonial powers while nationalist movements grew and both superpowers opposed old colonies.", concepts: ["pl13.decolonisation"] },
    { id: "pl13-l04-f6", front: "What do Israelis and Palestinians call the events of 1948?", back: "Israelis: the War of Independence. Palestinians: the Nakba (catastrophe).", concepts: ["pl13.arab-israeli"] },
    { id: "pl13-l04-f7", front: "What did Israel take in the Six-Day War (1967)?", back: "The West Bank, East Jerusalem, Gaza, Sinai and the Golan Heights.", concepts: ["pl13.arab-israeli"] },
    { id: "pl13-l04-f8", front: "Why did the Suez crisis (1956) end British and French power in the region?", back: "The US and USSR forced them to withdraw from Egypt, showing they could no longer act without superpower approval.", concepts: ["pl13.decolonisation"] },
    { id: "pl13-l04-f9", front: "Which came first: OPEC's founding or Kuwait's independence?", back: "OPEC (September 1960), with Kuwait as a founder; independence followed on 19 June 1961.", concepts: ["pl13.oil-age"] },
    { id: "pl13-l04-f10", front: "1973 oil shock: what happened to the oil price?", back: "It roughly quadrupled within months, from about 3 to nearly 12 USD a barrel.", concepts: ["pl13.oil-age"] },
    { id: "pl13-l04-f11", front: "When did Kuwait take full ownership of the Kuwait Oil Company?", back: "In 1975 (after taking 60 % in 1974).", concepts: ["pl13.oil-age"] },
    { id: "pl13-l04-f12", front: "In your energy work: what does 1973 teach about market power?", back: "A supply cut only bites when the market is tight; spare capacity elsewhere neutralises it.", concepts: ["pl13.oil-age"] },
  ],
};

export default lesson;
