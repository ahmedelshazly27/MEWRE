import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl13-l03",
  title: "The Second World War, 1939 to 1945",
  summary:
    "How Versailles, the Depression and aggressive regimes led to war; appeasement and Munich; the war's main turning points in Europe, North Africa and the Pacific; the Holocaust; the war in the Middle East and the Gulf; the atomic bombs; and the order built in 1944 to 1948 (the United Nations, Bretton Woods, human rights) that still frames the world.",
  minutes: 35,
  takeaway:
    "The Second World War grew from an unstable peace, a depression and regimes bent on conquest that were appeased too long; it killed tens of millions, included the Holocaust, and left the US and USSR as superpowers and a new order of institutions.",
  apply:
    "This week, notice the next time someone uses a Second World War analogy ('this is another Munich', 'he is a new Hitler'). Ask yourself what is really similar and what is different, and write one sentence on whether the analogy helps or misleads.",
  objectives: [
    "You can explain the chain from Versailles and the Depression to the German invasion of Poland in 1939, including appeasement.",
    "You can place the war's main turning points in order and explain why the Eastern Front was decisive.",
    "You can describe the Holocaust accurately and the war's reach into the Middle East and the Gulf.",
    "You can name the institutions created in 1944 to 1948 and say why they still matter.",
  ],
  concepts: [
    { id: "pl13.ww2-causes", name: "The road to the Second World War", description: "Resentment of Versailles, the Depression and the rise of expansionist regimes in Germany, Italy and Japan, with a weak League of Nations, led to a series of aggressions from 1931 to 1939.", competency: "pl-history", related: ["pl13.versailles", "pl13.appeasement", "pl13.great-depression"] },
    { id: "pl13.appeasement", name: "Appeasement and Munich", description: "The British and French policy of conceding to Hitler's demands to avoid war, culminating in the Munich Agreement (September 1938) that gave him the Sudetenland; abandoned after he seized Prague in March 1939.", competency: "pl-history", related: ["pl13.ww2-causes", "pl06.chicken"] },
    { id: "pl13.ww2-turning-points", name: "Turning points of the war", description: "Germany's failed invasion of the USSR (1941), Japan's attack on Pearl Harbor bringing in the US (1941), and the battles of Midway, El Alamein and Stalingrad (1942 to 1943) turned the war against the Axis.", competency: "pl-history", related: ["pl13.ww2-causes"] },
    { id: "pl13.holocaust", name: "The Holocaust", description: "Nazi Germany's systematic, state-organised murder of about six million Jews in 1941 to 1945, alongside the killing of Roma, disabled people, Soviet prisoners and others.", competency: "pl-history", related: ["pl13.totalitarianism"] },
    { id: "pl13.postwar-order", name: "The post-war order", description: "Institutions created at the end of the war: the IMF and World Bank (Bretton Woods, 1944), the United Nations (1945), the Nuremberg trials (1945 to 1946) and the Universal Declaration of Human Rights (1948).", competency: "pl-history", related: ["pl13.ww2-turning-points", "pl13.cold-war"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From an unstable peace to total war",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`The world you work in, the United Nations, the IMF and World Bank, the dollar at the centre of finance, the veto powers on the Security Council, was built in the last years of this war. It is also the source of the most used (and abused) analogies in politics: "Munich", "appeasement", "a new Hitler". Knowing the real story lets you use those analogies carefully.`,
        },
        {
          kind: "timeline",
          title: "The Second World War in ten moments",
          events: [
            { year: 1931, label: "Japan seizes Manchuria", detail: "The League of Nations condemns it but does nothing effective." },
            { year: 1937, label: "Japan invades China", detail: "Full-scale war in China begins; Nanjing falls in December." },
            { year: 1938, label: "Munich Agreement", detail: "Britain and France accept Germany's annexation of the Sudetenland (September)." },
            { year: 1939, label: "Germany invades Poland", detail: "1 September; Britain and France declare war on 3 September." },
            { year: 1940, label: "Fall of France", detail: "Germany conquers France in six weeks; Britain fights on alone." },
            { year: 1941, label: "USSR invaded; Pearl Harbor", detail: "Germany attacks the USSR (22 June); Japan attacks the US fleet (7 December)." },
            { year: 1942, label: "Turning points", detail: "Midway (June), El Alamein (October to November), Stalingrad (from August to February 1943)." },
            { year: 1944, label: "D-Day; Bretton Woods", detail: "Allied landings in Normandy (6 June); the IMF and World Bank are designed (July)." },
            { year: 1945, label: "End of the war; the UN", detail: "Germany surrenders (8 May); atomic bombs on Hiroshima and Nagasaki (August); Japan surrenders; the UN is founded." },
          ],
          caption: "Anchor dates: 1939, 1941, 1945.",
        },
        {
          kind: "md",
          md: md`### The world before: three dissatisfied powers

Three powers wanted to overturn the order of 1919:

- **Germany** under Hitler wanted to undo Versailles, unite all Germans in one Reich, and conquer "living space" (*Lebensraum*) in Eastern Europe, an idea tied to his racial ideology.
- **Italy** under Mussolini wanted a new Roman empire in the Mediterranean and Africa; it invaded **Ethiopia** (then Abyssinia) in 1935.
- **Japan**, ruled increasingly by its military, wanted an empire in East Asia with secure raw materials. It seized **Manchuria** (north-east China) in 1931 and launched a full war on China in 1937.

The **League of Nations** condemned these aggressions but had no army and no American membership, and its sanctions on Italy excluded oil. Each failure taught the aggressors that force worked.`,
        },
        {
          kind: "md",
          md: md`### Hitler's steps and the policy of appeasement

From 1935 Hitler broke the Versailles limits one at a time, each time testing the reaction: open rearmament (1935); troops into the demilitarised **Rhineland** (1936); the annexation of **Austria** (the *Anschluss*, March 1938); then a demand for the **Sudetenland**, the German-speaking border areas of **Czechoslovakia**.

At **Munich** in September 1938, the British prime minister **Neville Chamberlain** and the French prime minister **Édouard Daladier** agreed to let Germany take the Sudetenland, without Czechoslovakia at the table. Chamberlain returned promising "peace for our time". This was the high point of **appeasement**: meeting a dictator's demands in the hope of satisfying him.

In **March 1939** Hitler seized the rest of the Czech lands, showing that his aims went beyond uniting Germans. Britain and France then guaranteed **Poland**. In August 1939 Hitler and Stalin shocked the world with the **Nazi-Soviet Pact** (the Molotov-Ribbentrop Pact), with a secret protocol dividing Eastern Europe between them. Freed from a two-front war, Germany invaded Poland on **1 September 1939**. Britain and France declared war two days later.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Neville Chamberlain, and was appeasement foolish?",
          md: md`**Neville Chamberlain** (1869 to 1940) was British prime minister from 1937 to 1940, a careful administrator rather than a war leader. **What was going on:** Britain had lost close to a million men in the First World War, its public dreaded another, its rearmament had only begun, and its empire and dominions were not ready to fight over Czechoslovakia. **The debate:** for decades "Munich" meant cowardice. Some historians argue that Chamberlain bought a year to build fighter aircraft and radar that helped win the Battle of Britain in 1940; others reply that Germany gained more from that year, and that Czechoslovakia's army and fortifications were lost. **Why it matters:** "Munich" became the most powerful analogy in modern foreign policy, used to justify firmness, and sometimes war, ever since.`,
        },
        {
          kind: "flow",
          title: "The causal chain to 1939",
          steps: [
            { label: "Versailles resentment", detail: "Germany humiliated, borders and limits resented" },
            { label: "Depression", detail: "Mass unemployment, democracy discredited" },
            { label: "Nazi dictatorship", detail: "1933: rearmament and a programme of conquest" },
            { label: "Weak deterrence", detail: "The League fails; Britain and France appease" },
            { label: "Nazi-Soviet Pact", detail: "August 1939: no two-front war for Germany" },
            { label: "Invasion of Poland", detail: "1 September 1939: the European war begins" },
          ],
        },
        {
          kind: "explain",
          prompt: "Why did the Nazi-Soviet Pact of August 1939 make war in Europe more likely, so soon after Britain and France had guaranteed Poland?",
          answer: "Hitler's generals feared a two-front war, the problem that had helped defeat Germany in 1918. By agreeing with Stalin to divide Eastern Europe, Hitler removed the threat from the east and gained Soviet raw materials. He could attack Poland expecting the Soviets to join rather than oppose him, and expecting Britain and France to be unable to help Poland in time. The pact turned a risky gamble into one he judged worth taking.",
        },
        {
          kind: "md",
          md: md`### The war: how the Axis rose and fell

**1939 to 1941: the Axis wins.** Germany conquered Poland, then Denmark, Norway, the Netherlands, Belgium and, in six weeks in 1940, **France**. Britain, led from May 1940 by **Winston Churchill**, refused to make peace and won the air **Battle of Britain**. Italy joined Germany; Japan signed an alliance with both.

**1941: the two fatal decisions.** On **22 June 1941** Hitler invaded the **Soviet Union** (Operation Barbarossa), opening the largest land war in history. On **7 December 1941** Japan attacked the US Pacific fleet at **Pearl Harbor** in Hawaii, hoping to destroy American power in the Pacific long enough to seize South-East Asia's oil and rubber. Hitler then declared war on the United States. Germany and Japan were now fighting the world's largest army and its largest economy at the same time.

**1942 to 1943: the turning points.** At **Midway** (June 1942) the US Navy sank four Japanese aircraft carriers. At **El Alamein** in Egypt (October to November 1942) the British stopped the German and Italian drive on the Suez Canal. At **Stalingrad** (August 1942 to February 1943) a German army was surrounded and destroyed.

**1944 to 1945: the end.** The Soviets pushed west; the Western Allies landed in Normandy on **D-Day** (6 June 1944). Germany surrendered on **8 May 1945** after Hitler's suicide in Berlin. In August the US dropped atomic bombs on **Hiroshima** (6 August) and **Nagasaki** (9 August), and the USSR attacked Japanese forces in Manchuria; Japan announced its surrender on 15 August and signed it on 2 September.

Most of the German army's losses were suffered on the **Eastern Front**, and the Soviet Union lost around 27 million people, more than any other country. China, fighting Japan from 1937, also lost many millions.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Winston Churchill?",
          md: md`**Winston Churchill** (1874 to 1965) was a British politician, soldier and writer. In the 1930s he was an outsider who warned against Hitler and opposed appeasement. **What was going on:** he became prime minister on 10 May 1940, the day Germany attacked in the west; within weeks France was collapsing and the British army escaped from **Dunkirk**. **Why he matters:** he kept Britain fighting when a negotiated peace was being discussed. On 4 June 1940 he told Parliament: "we shall fight on the beaches, we shall fight on the landing grounds, we shall fight in the fields and in the streets, we shall fight in the hills; we shall never surrender." He is also a contested figure, criticised for his imperial views and for policies in India, including during the Bengal famine of 1943, which historians debate.`,
        },
        {
          kind: "explain",
          prompt: "Why do historians call 1941 the year the war's outcome was decided, even though fighting continued until 1945?",
          answer: "In 1941 Germany invaded the Soviet Union and Japan attacked the United States, and Germany then declared war on America. The Axis was now fighting the two largest powers, with far greater populations, industry and resources, at the same time. Once Germany failed to knock out the USSR quickly, a long war of production favoured the Allies. The later battles decided when and how the war ended, more than whether the Axis could win.",
        },
      ],
    },
    {
      layer: "applied",
      title: "The Holocaust, the Middle East, the bomb and the new order",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "What was the Holocaust?",
          md: md`The **Holocaust** (in Hebrew, the **Shoah**) was the systematic murder of about **six million Jews**, roughly two-thirds of Europe's Jews, by Nazi Germany and its collaborators. **How it unfolded:** after 1933, German Jews were stripped of rights (the Nuremberg Laws, 1935), attacked (the November 1938 pogrom known as Kristallnacht) and pushed to emigrate. After the invasion of the USSR in 1941, mobile killing units shot Jews by the hundreds of thousands; from 1942 the regime organised deportation by rail to **death camps** such as **Auschwitz-Birkenau** and Treblinka, where most were murdered in gas chambers. **Others targeted** included the Roma, disabled people, Soviet prisoners of war, Poles and political opponents. **Why it matters:** it is the most documented genocide in history; it led to the word "genocide" (coined by the lawyer Raphael Lemkin in 1944), the Genocide Convention (1948), and it is central to the history of the State of Israel.`,
        },
        {
          kind: "md",
          md: md`### The war in the Middle East and the Gulf

The region mattered for two reasons: the **Suez Canal** (the route to India and Asia) and **oil**.

- **North Africa:** Italian and then German forces under **Erwin Rommel** fought the British across Libya and Egypt until El Alamein (1942); Allied landings in Morocco and Algeria followed, and the Axis surrendered in Tunisia in May 1943.
- **Iraq, 1941:** a nationalist government under **Rashid Ali al-Gaylani** took power and sought German support; Britain sent troops and restored a pro-British government after a short war in May 1941.
- **Iran, 1941:** Britain and the USSR invaded Iran in August 1941 to secure its oil and a supply route to the Soviet Union; **Reza Shah** abdicated in favour of his son, **Mohammad Reza Pahlavi**.
- **Kuwait:** drilling at Burgan was halted during the war and the wells were plugged in 1942 so they could not be used by an enemy. Exports began only on 30 June 1946.
- **Saudi Arabia:** in February 1945, on his way home from the Yalta conference, President Roosevelt met **King Abdulaziz Ibn Saud** aboard the USS Quincy in the Great Bitter Lake on the Suez Canal, the start of the long US-Saudi relationship.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who decided to use the atomic bomb, and why is it debated?",
          md: md`**Harry Truman** became US president in April 1945 when Roosevelt died. The **Manhattan Project**, a secret American, British and Canadian programme begun in 1942 out of fear that Germany would build a bomb first, tested the first atomic weapon in July 1945. **The decision:** Truman approved its use against Japanese cities. Roughly 110,000 to over 200,000 people died in Hiroshima and Nagasaki by the end of 1945, depending on the estimate. **The debate:** the traditional view is that the bombs ended the war without an invasion that would have cost far more lives on both sides. Critics argue that Japan was near surrender, that the Soviet declaration of war mattered as much, that a demonstration or changed surrender terms could have been tried, and that targeting cities full of civilians was wrong in itself. Historians still disagree on the weight of each factor.`,
        },
        {
          kind: "question",
          question: {
            id: "pl13-l03-p1",
            type: "decision",
            prompt: md`You are a British cabinet minister in September 1938. Hitler demands the Sudetenland and threatens war. Britain's air defences are not ready, public opinion dreads war, and the dominions (Canada, Australia, South Africa) are reluctant. Which course was most defensible **with what you could know then**?`,
            options: [
              { text: "Accept Hitler's demand and trust his promise that it is his last.", score: 0.4, feedback: "This is what happened. Many at the time sincerely believed it; but Hitler's record since 1935 gave reasons to doubt any promise." },
              { text: "Accept the deal to buy time, but rearm at full speed and build alliances on the assumption that war is coming.", score: 1, feedback: "The most defensible: it treats the deal as a delay, not as peace. Britain did accelerate rearmament after Munich, though historians debate whether the year helped Britain or Germany more." },
              { text: "Declare war immediately, alone if necessary.", score: 0.5, feedback: "Morally clear, and Czechoslovakia's army and fortifications would have been on the Allied side. But Britain was poorly prepared and divided, and the risks were large." },
            ],
            explanation: md`Judging past decisions fairly means asking what the decision-maker could know, not what we know now. That is how you avoid hindsight bias while still learning from Munich.`,
            concepts: ["pl13.appeasement"],
            difficulty: 3,
          },
        },
        { kind: "xref", to: "pl03.hindsight-bias", note: "Judging Chamberlain only by what happened later is the hindsight bias in action; the fair question is what he could know in 1938." },
        {
          kind: "md",
          md: md`### The new order, 1944 to 1948

Planners on the Allied side were determined not to repeat 1919. They built institutions before the war even ended:

| Institution | Year | Purpose |
|---|---|---|
| **IMF and World Bank** | 1944 (Bretton Woods, New Hampshire) | Stable exchange rates tied to the US dollar (itself tied to gold), lending for reconstruction and development |
| **United Nations** | 1945 (Charter signed in San Francisco in June; in force 24 October) | Collective security, with five permanent Security Council members holding a veto: the US, USSR, Britain, France and China |
| **Nuremberg trials** | 1945 to 1946 | Leading Nazis tried for crimes against peace, war crimes and crimes against humanity |
| **Universal Declaration of Human Rights** | 1948 | A common standard of rights adopted by the UN General Assembly |

Europe was left divided between Soviet-occupied east and Western-occupied west, and the old colonial powers were exhausted. Two superpowers, the **United States** and the **Soviet Union**, now faced each other. That is lesson 4.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "The total death toll",
          md: md`Total deaths in the Second World War, military and civilian, are usually given as about 70 to 85 million, roughly 3 % of the world's population at the time. Figures for China and the USSR carry especially wide margins. Say "tens of millions, most of them civilians", or "around 70 to 85 million", not a precise number.`,
        },
        {
          kind: "explain",
          prompt: "How did the planners of 1944 and 1945 try to avoid the mistakes made after 1918?",
          answer: "After 1918 the US stayed out of the League, the gold standard spread depression, and Germany was punished but not reintegrated. In 1944 to 1945 the US led the new institutions itself, Bretton Woods created managed exchange rates and lending to prevent another 1930s, the UN gave the great powers a veto so they would stay inside the system, and Western Germany and Japan were rebuilt rather than bled by reparations. The aim was an order that the strongest powers had a stake in keeping.",
        },
      ],
    },
    {
      layer: "field",
      title: "Using the war well in thought and talk",
      blocks: [
        {
          kind: "md",
          md: md`### So what for today

- **The architecture is still standing.** The UN Security Council veto, the IMF and World Bank, and human rights law all date from 1944 to 1948. Debates about reforming them are debates about whether 1945's balance of power still fits the world.
- **Deterrence and appeasement.** Leaders ever since have asked whether a concession will satisfy an adversary or encourage it. The honest answer is that it depends on the adversary's aims, which are hard to read.
- **The Munich analogy is overused.** The British prime minister Anthony Eden saw Egypt's Nasser as a new Mussolini in 1956; others invoked Munich over Vietnam and Iraq. Each time, critics argued the analogy distorted the choice.
- **Memory differs.** For Russians it is the "Great Patriotic War", for Chinese the "War of Resistance against Japan", for Jews the time of the Shoah. Knowing which war a person remembers helps you understand them.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes",
          md: md`- **"America won the war."** The US was decisive at sea, in the air and through industry, but most German land forces were destroyed by the Soviet army, and Britain and China fought from the start.
- **"The war began in 1939."** In Asia it began in 1937 (or 1931). Europe's war began in 1939.
- **Casual Hitler comparisons.** Comparing an opponent to Hitler ends serious discussion and trivialises the Holocaust.
- **Vague numbers.** Say "about six million Jews" (a solid figure) and "around 70 to 85 million dead in total" (an estimate).`,
        },
        {
          kind: "question",
          question: {
            id: "pl13-l03-p2",
            type: "short",
            prompt: md`In a meeting about a long-running dispute with a contractor, a senior colleague says: "If we give in on this claim, it will be Munich all over again: they will just want more." Write a calm 80 to 120 word reply that takes the point seriously but tests whether the Munich analogy really fits.`,
            rubric: [
              "Acknowledges the real concern (that a concession can encourage more demands).",
              "Briefly explains what Munich was (1938, Sudetenland, Hitler's aims were unlimited).",
              "Identifies a key difference: whether the other party's aims are limited and whether the relationship is repeated and rule-governed.",
              "Proposes a practical test or alternative (concede on merit, set conditions, document a precedent).",
              "Respectful in tone; no lecturing.",
            ],
            modelAnswer: md`"I agree we should not set a precedent that invites more claims. But Munich worked out badly because Hitler's aims had no limit; he took the Sudetenland and then the rest of Czechoslovakia six months later. Our contractor's aim is limited: they want to finish the job and get paid, and we will deal with them again. So the real question is whether this claim is valid under the contract. If it is, settling it on the merits is not appeasement. If it is not, we refuse it. Either way, let us write down the basis for the decision so it cannot be read as a general softening."`,
            explanation: md`Analogies are tools for spotting risk, not proofs. The test is whether the key feature of the original case (unlimited aims) is present.`,
            concepts: ["pl13.appeasement"],
            difficulty: 2,
          },
        },
        { kind: "xref", to: "pl06.credible-commitment", note: "Deterrence after 1945 was built on credible commitments, the lesson many drew from the failure of the 1930s guarantees." },
        { kind: "sources", refs: ["pl13-r1", "pl13-r6", "pl13-r8"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl13-l03-q1",
      type: "order",
      prompt: "Order Hitler's steps before the war, oldest first.",
      items: [
        "Troops into the demilitarised Rhineland",
        "Annexation of Austria (the Anschluss)",
        "The Munich Agreement gives Germany the Sudetenland",
        "Germany seizes the rest of the Czech lands",
        "The Nazi-Soviet Pact",
        "The invasion of Poland",
      ],
      explanation: md`1936, March 1938, September 1938, March 1939, August 1939, 1 September 1939.`,
      concepts: ["pl13.ww2-causes", "pl13.appeasement"],
      difficulty: 2,
    },
    {
      id: "pl13-l03-q2",
      type: "mcq",
      prompt: "Why did Britain and France abandon appeasement in March 1939?",
      options: [
        "Because Germany invaded Poland",
        "Because Hitler seized the rest of the Czech lands, showing his aims went beyond uniting Germans",
        "Because the US entered the war",
        "Because Mussolini asked them to",
      ],
      answer: 1,
      explanation: md`The Sudetenland could be presented as uniting German speakers; Prague could not. Britain and France then guaranteed Poland.`,
      concepts: ["pl13.appeasement"],
      difficulty: 2,
    },
    {
      id: "pl13-l03-q3",
      type: "multi",
      prompt: "Which events of 1941 turned the war into a struggle the Axis was likely to lose? (Select all that apply.)",
      options: [
        "Germany's invasion of the Soviet Union",
        "Japan's attack on Pearl Harbor",
        "Germany's declaration of war on the United States",
        "The D-Day landings",
      ],
      answer: [0, 1, 2],
      explanation: md`All three happened in 1941 and pitted the Axis against the largest army and the largest economy at once. D-Day was in 1944.`,
      concepts: ["pl13.ww2-turning-points"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl13-l03-q4",
      type: "mcq",
      prompt: "Why did Britain and the USSR invade Iran in 1941?",
      options: [
        "To install a Soviet government",
        "To secure Iran's oil and a supply route to the Soviet Union",
        "Because Iran had declared war on Britain",
        "To capture the Suez Canal",
      ],
      answer: 1,
      explanation: md`Reza Shah was seen as leaning towards Germany; the Allies needed Iranian oil and a route to send supplies to the USSR. He abdicated in favour of his son.`,
      concepts: ["pl13.ww2-turning-points"],
      difficulty: 2,
    },
    {
      id: "pl13-l03-q5",
      type: "mcq",
      prompt: "About how many Jews were murdered in the Holocaust?",
      options: ["About 600,000", "About two million", "About six million", "About twenty million"],
      answer: 2,
      explanation: md`About six million, roughly two-thirds of Europe's Jews. This figure is well established from German records, deportation lists and demographic studies.`,
      concepts: ["pl13.holocaust"],
      difficulty: 1,
    },
    {
      id: "pl13-l03-q6",
      type: "mcq",
      prompt: "Which institution was created at Bretton Woods in 1944?",
      options: ["The United Nations", "The International Monetary Fund", "NATO", "The League of Nations"],
      answer: 1,
      explanation: md`Bretton Woods created the IMF and the World Bank. The UN was founded in 1945, NATO in 1949, the League in 1920.`,
      concepts: ["pl13.postwar-order"],
      difficulty: 1,
    },
  ],
  flashcards: [
    { id: "pl13-l03-f1", front: "Name two causes that made a second world war possible after 1918.", back: "Resentment of the Versailles treaty in Germany, and the Depression that brought extremists to power.", concepts: ["pl13.ww2-causes"] },
    { id: "pl13-l03-f2", front: "What was appeasement (1930s)?", back: "The British and French policy of meeting Hitler's demands to avoid war, peaking at Munich in 1938.", concepts: ["pl13.appeasement"] },
    { id: "pl13-l03-f3", front: "What did the Munich Agreement (September 1938) do?", back: "It let Germany annex the Sudetenland, the German-speaking border areas of Czechoslovakia.", concepts: ["pl13.appeasement"] },
    { id: "pl13-l03-f4", front: "Why did the Nazi-Soviet Pact (August 1939) make the invasion of Poland likely?", back: "It freed Germany from the fear of a two-front war and split Eastern Europe with Stalin.", concepts: ["pl13.ww2-causes"] },
    { id: "pl13-l03-f5", front: "Which came first: Pearl Harbor or the German invasion of the USSR?", back: "The invasion of the USSR (22 June 1941); Pearl Harbor was 7 December 1941.", concepts: ["pl13.ww2-turning-points"] },
    { id: "pl13-l03-f6", front: "Name three turning points of 1942 to 1943 (one per front).", back: "Midway (Pacific), El Alamein (North Africa), Stalingrad (Eastern Front).", concepts: ["pl13.ww2-turning-points"] },
    { id: "pl13-l03-f7", front: "Where were most of the German army's losses suffered?", back: "On the Eastern Front, against the Soviet Union, which lost around 27 million people.", concepts: ["pl13.ww2-turning-points"] },
    { id: "pl13-l03-f8", front: "The Holocaust in one sentence", back: "Nazi Germany's state-organised murder of about six million Jews, 1941 to 1945, alongside Roma, disabled people and others.", concepts: ["pl13.holocaust"] },
    { id: "pl13-l03-f9", front: "Why was Kuwait's oil not exported until 1946?", back: "Drilling was halted in the war and the Burgan wells were plugged in 1942 to deny them to an enemy.", concepts: ["pl13.ww2-turning-points"] },
    { id: "pl13-l03-f10", front: "The atomic bombs of 1945: what is the main historical argument that they were not needed to end the war?", back: "Japan may already have been close to surrender, especially once the USSR declared war on it in August 1945.", concepts: ["pl13.ww2-turning-points"] },
    { id: "pl13-l03-f11", front: "Which institutions came out of 1944 to 1948?", back: "The IMF and World Bank (1944), the UN (1945), the Universal Declaration of Human Rights (1948).", concepts: ["pl13.postwar-order"] },
    { id: "pl13-l03-f12", front: "When does the 'Munich' analogy fail?", back: "When the other side's aims are limited; Munich went wrong because Hitler's aims were unlimited.", concepts: ["pl13.appeasement"] },
  ],
};

export default lesson;
