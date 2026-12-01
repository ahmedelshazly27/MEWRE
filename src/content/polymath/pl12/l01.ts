import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl12-l01",
  title: "The first humans and the farming revolution",
  summary:
    "The whole human story on one line; where our species came from and how it spread; why people in several places, independently, started farming about 11,000 years ago; and why farming was both the foundation of everything later and, for the first farmers, a worse life.",
  minutes: 30,
  takeaway:
    "For about 95 per cent of our species' history everyone was a forager; farming, invented independently in several places after the Ice Age, made surplus, towns and states possible, at a cost to health and equality.",
  apply:
    "At one family meal this week, trace three foods on the table (for example rice, wheat bread and chicken) back to where they were first domesticated, and tell the story of one of them in under a minute. Note what surprised people.",
  objectives: [
    "You can place the main stages of human prehistory in order: our species in Africa, the spread across the world, the end of the Ice Age, farming.",
    "You can explain why farming began after the Ice Age, and that it was invented independently in several regions.",
    "You can give the case that farming was a mixed blessing (health, inequality, disease) and the case that it made civilisation possible.",
    "You can trace the causal chain from farming to surplus, towns and specialists.",
  ],
  concepts: [
    { id: "pl12.human-origins", name: "Human origins and dispersal", description: "Homo sapiens appeared in Africa by about 300,000 years ago and spread across the rest of the world mainly from about 70,000 to 50,000 years ago, meeting and sometimes interbreeding with Neanderthals and other humans.", competency: "pl-history", related: ["pl12.farming-revolution"] },
    { id: "pl12.farming-revolution", name: "The farming (Neolithic) revolution", description: "The shift from foraging to growing crops and herding animals, beginning about 11,500 years ago in the Fertile Crescent; it produced storable surplus, villages and rising population.", competency: "pl-history", related: ["pl12.independent-domestication", "pl12.costs-of-farming", "pl12.first-states"] },
    { id: "pl12.independent-domestication", name: "Independent centres of domestication", description: "Farming was invented separately in several regions (the Fertile Crescent, China, Mesoamerica, the Andes, New Guinea, parts of Africa and eastern North America), which shows it was a common response to post-Ice Age conditions, not one lucky discovery.", competency: "pl-history", related: ["pl12.farming-revolution", "pl12.great-divergence"] },
    { id: "pl12.costs-of-farming", name: "The costs of farming", description: "Early farmers were often shorter, less healthy and more unequal than foragers, and caught new diseases from animals; the argument made by Jared Diamond (1987) and others that farming was a mixed blessing.", competency: "pl-history", related: ["pl12.farming-revolution", "pl07.unintended-consequences"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The world before, and the long road to farming",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Every history you will read later (empires, religions, revolutions, oil) sits on top of one change: people started to grow food instead of finding it. If you know why that happened and what it cost, you can explain in two minutes why cities, taxes, armies and writing appeared at all, and you have a calm answer when someone says humans were "happier as hunters".`,
        },
        {
          kind: "timeline",
          title: "The whole story on one line: the master timeline of this module",
          events: [
            { year: -300000, label: "Homo sapiens in Africa", detail: "Oldest known fossils of our species, Jebel Irhoud, Morocco." },
            { year: -60000, label: "Main spread out of Africa", detail: "Roughly 70,000 to 50,000 years ago." },
            { year: -9500, label: "Farming begins", detail: "Fertile Crescent first; other regions independently later." },
            { year: -3200, label: "First writing and cities", detail: "Uruk in Mesopotamia; Egypt soon after (lesson 2)." },
            { year: -500, label: "Axial age and classical empires", detail: "Persia, Greece, Rome, Maurya India, Han China (lesson 3)." },
            { year: 750, label: "Abbasid caliphate, Tang China", detail: "The medieval world (lesson 4)." },
            { year: 1250, label: "Mongol empire at its height", detail: "Then the Black Death, 1347 to 1351." },
            { year: 1450, label: "Printing press in Europe", detail: "The making of the modern world begins (lesson 5)." },
            { year: 1780, label: "Industrial Revolution under way", detail: "Steam, coal and factories in Britain." },
            { year: 1900, label: "European empires at their peak", detail: "Where module pl13 picks up." },
          ],
          caption: "Not to scale: if the whole 300,000 years were one day, farming would begin at about 11:05 pm and the printing press at about 11:57 pm.",
        },
        {
          kind: "md",
          md: md`### Segment 1: a species of foragers

Our species, **Homo sapiens**, appeared in Africa. The oldest fossils that most researchers assign to it, from **Jebel Irhoud** in Morocco, are about **300,000 years** old. Earlier human species had already left Africa long before: **Homo erectus** spread into Asia around 1.8 million years ago, and **Neanderthals** lived in Europe and western Asia.

Modern humans spread across the rest of the world mainly from about **70,000 to 50,000 years ago**, reaching Australia by around 50,000 years ago (possibly earlier) and the Americas by at least 15,000 years ago. Along the way they met Neanderthals and sometimes had children with them: most people of non-African ancestry today carry about 1 to 2 per cent Neanderthal DNA. By about 40,000 years ago the Neanderthals had disappeared.

For almost all of this time, everyone lived as a **forager** (hunter-gatherer): small mobile bands of a few dozen people, moving with the seasons, sharing food. The climate was the **Ice Age**: colder, drier and, above all, wildly **unstable**. That instability is the key to what happened next.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Ice Age, and why did its end matter?",
          md: md`**When and where:** the last glacial period lasted from about 115,000 to about 11,700 years ago; its coldest point was about 20,000 years ago, when ice sheets covered much of North America and northern Europe and sea levels were about 120 metres lower (the Gulf was largely dry land). **What was going on:** the climate swung sharply from decade to decade, so no one could rely on the same plants growing in the same place for long. **Why it matters here:** about 11,700 years ago the world entered the **Holocene**, a warmer, wetter and much more stable climate. Farming was probably impossible before it and appeared in several regions within a few thousand years after it began.`,
        },
        {
          kind: "explain",
          prompt: "Why might a stable climate matter more for the start of farming than a warm one?",
          answer: "Farming is a bet on the future: you plant this year and harvest months later, in the same place, and you improve the crop over many generations of seed. In a climate that swings sharply from decade to decade, that bet fails too often, and foraging (moving to wherever food is) is safer. The stable Holocene made the bet pay often enough for people to keep making it.",
        },
        {
          kind: "md",
          md: md`### Segment 2: the farming revolution

About **11,500 years ago (around 9500 BCE)**, people in the **Fertile Crescent** began cultivating wild wheat, barley, lentils and peas, and within a couple of thousand years were herding goats, sheep, cattle and pigs. This change from foraging to farming is called the **Neolithic** (New Stone Age) **revolution**, a name given in the 1930s by the archaeologist V. Gordon Childe. It was not quick: it took thousands of years, and many groups mixed farming and foraging for generations.

The striking fact is that it happened **independently** in several places, with different crops: rice and millet in **China** (from about 9,000 years ago), maize, beans and squash in **Mesoamerica**, potatoes and llamas in the **Andes**, taro and bananas in **New Guinea**, sorghum and yams in parts of **Africa**. Nobody taught anyone; the same post-Ice Age conditions produced the same kind of answer. Historians count at least seven independent centres; the exact number depends on how you count.

Why did people do it at all? The leading explanations combine: the stable Holocene climate; **population pressure** (more people, fewer big animals to hunt); people already settling near rich wild stands of cereals; and **social** motives such as feasting. No single cause is accepted by everyone.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Fertile Crescent?",
          md: md`**Where:** an arc of land running from the Nile valley through the Levant (today's Palestine, Israel, Lebanon, Jordan, Syria) and southeastern Turkey, then down the Tigris and Euphrates through Iraq towards the head of the Gulf. The name was coined by the American archaeologist James Henry Breasted in 1916. **Why it matters:** the wild ancestors of several of the world's most useful crops (wheat, barley, lentils) and animals (goats, sheep, cattle) all lived there, close together. That accident of nature made it the first place where farming took hold, and later, in Mesopotamia, the first place with cities and writing. Kuwait sits at its southeastern edge.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is Göbekli Tepe?",
          md: md`A hilltop site in southeastern Turkey, near Şanlıurfa, excavated from 1995 by the German archaeologist Klaus Schmidt. From about **9500 BCE**, people there raised huge carved stone pillars, some over 5 metres tall, decorated with foxes, snakes and vultures. It was built at the very start of farming, by people who still lived mostly by hunting and gathering. Schmidt called it a temple and suggested that gathering to build it may have pushed people to cultivate cereals: "first the temple, then the city". Later excavations found houses and signs of daily life, so the "temple" reading is now debated. Either way, it shows that foragers could organise large projects before farming was established.`,
        },
        {
          kind: "flow",
          title: "From farming to the first towns: the causal chain",
          steps: [
            { label: "Stable Holocene climate", detail: "After about 9700 BCE, harvests become predictable." },
            { label: "Cultivation and herding", detail: "Wild cereals and animals in the Fertile Crescent are tended, then domesticated." },
            { label: "Storable surplus", detail: "Grain keeps for months; one family can grow more than it eats." },
            { label: "More people, settled villages", detail: "Births rise; people stay near fields and stores." },
            { label: "Specialists, inequality, disease", detail: "Some people stop farming (craft, religion, rule); stores can be owned and taken; crowds and animals spread infection." },
          ],
          caption: "The thread runs on into lesson 2: surplus plus dense settlement is what makes cities, taxes and writing possible.",
        },
        {
          kind: "explain",
          prompt: "Why does a storable surplus lead to inequality, and why is that harder among mobile foragers?",
          answer: "A forager band cannot carry much, and food spoils, so there is little to own and every one must share to survive. Grain kept in a store can be owned, inherited, taxed or stolen, so some families end up with more than others, and someone who controls the store can feed soldiers, priests or workers. Surplus is not just more food; it is wealth that can be held, and holding it creates power.",
        },
        { kind: "sources", refs: ["pl12-r1", "pl12-r2", "pl12-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Was farming a good deal? Taking the argument apart",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 3: the worst mistake?

In 1987 the American geographer and biologist **Jared Diamond** published a short essay in *Discover* magazine with a provocative title: "The Worst Mistake in the History of the Human Race". His argument, which the historian Yuval Noah Harari repeated in *Sapiens* (chapter title: "History's Biggest Fraud"), goes like this:

| Claim | What the evidence says |
|---|---|
| Early farmers were **less healthy** | Many skeletal studies show shorter stature, more tooth decay and more signs of malnutrition after farming arrived, though not everywhere. |
| They **worked harder** | Plausible but hard to measure; studies of modern foragers give mixed answers. |
| They caught **new diseases** | Crowds plus animals bred infections: measles, for example, is closely related to rinderpest, a disease of cattle. |
| Society became **unequal** | Rich burials, big houses and later kings and slaves appear only after surplus. |
| Diets became **narrower** | A few starchy crops replaced dozens of wild foods; a bad harvest meant famine. |

So why did farming win? Because it fed **more people per square kilometre**, many times more than foraging. Farming communities grew, and wherever they met foragers they usually outnumbered and replaced or absorbed them. It spread not because each farmer was happier but because farming **societies** grew larger. The political scientist **James C. Scott** adds a twist in *Against the Grain* (2017): grain was ideal for early states, because it ripens at one visible time and can be measured, stored and taxed.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Jared Diamond?",
          md: md`An American scientist (born 1937) trained in physiology who became a geographer at the University of California, Los Angeles, after decades of fieldwork on birds in New Guinea. He is best known for *Guns, Germs, and Steel* (1997, Pulitzer Prize 1998), which argues that geography (which plants and animals could be domesticated, and the shape of continents) explains why Eurasian societies came to dominate others. Historians admire his ambition and criticise him for leaving too little room for human choices and for some simplifications. You will meet his argument again in lesson 5 as one of the main explanations of why the West rose.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Taking a claim apart: \"Humans were happier as hunters\"",
          given: md`At a dinner someone says: "Farming was a disaster; we were happier as hunter-gatherers." Take the claim apart the way a historian would.`,
          steps: [
            { md: md`**What part is supported?** Early farmers' skeletons often show worse health, and inequality and many infectious diseases followed farming. That is real evidence, not a romantic myth.` },
            { md: md`**What part is overstated?** "Happier" cannot be measured from bones. Foragers also faced high infant mortality, violence between groups and hunger in bad seasons.` },
            { md: md`**What does the claim miss?** Farming fed many more people per square kilometre. That is why it spread, and every later achievement (cities, writing, science, medicine) depended on that surplus.` },
            { md: md`**Is it one claim or two?** "Individual early farmers had harder lives" (fairly well supported) is different from "humanity would be better off without farming" (a value judgement no evidence can settle).` },
          ],
          result: md`A fair answer: "There is something to it: the first farmers were often shorter and sicker than foragers. But farming fed far more people, and everything since depends on it. It was a trade-off, not simply a mistake."`,
        },
        {
          kind: "question",
          question: {
            id: "pl12-l01-p1",
            type: "mcq",
            prompt: "Which is the best example of an independent invention of farming?",
            options: [
              "Wheat farming spreading from Anatolia into Greece and then the Balkans",
              "Maize being domesticated in Mesoamerica from a wild grass called teosinte",
              "Portuguese ships bringing maize to Africa in the 1500s",
              "Goats being herded in Egypt after being domesticated in the Fertile Crescent",
            ],
            answer: 1,
            explanation: md`Maize was domesticated in Mexico from teosinte, with no contact with Old World farmers. The others are cases of **diffusion**: a farming package spreading from where it began.`,
            concepts: ["pl12.independent-domestication"],
            difficulty: 1,
          },
        },
        {
          kind: "md",
          md: md`### Non-example: what looks like the farming revolution but is not

- **Diffusion is not invention.** When farmers from Anatolia carried wheat into Europe from about 6500 BCE (ancient DNA shows the farmers themselves moved), Europe did not "invent" farming.
- **Harvesting wild plants is not domestication.** Foragers had gathered wild grains for thousands of years. Domestication means the plant itself changed under human selection: for example, wheat whose ears no longer shatter and scatter their seed, so it needs people to harvest and sow it.
- **A single site is not a revolution.** Göbekli Tepe is a dramatic monument, not proof that farming began there.`,
        },
      ],
    },
    {
      layer: "field",
      title: "So what for today, and saying it well",
      blocks: [
        {
          kind: "md",
          md: md`### So what for today

- **Your plate is a history book.** Rice (China), wheat (Fertile Crescent), chicken (Southeast Asia), tomatoes and potatoes (the Americas, arriving in the Old World only after 1492), dates (domesticated in the Gulf and Mesopotamia region). The machboos on a Kuwaiti table combines domestications from three continents.
- **Trade-offs at scale.** Farming is the first big example of something you will meet often: a change that is good for the group's size and power but costly for many individuals. Ask of any reform: better for whom, and measured how?
- **Population is the engine.** From farming onwards, the number of people the land can feed drives most of history, until the Industrial Revolution breaks the link (lesson 5).

**Say it well:** "For about 95 per cent of our history we were all foragers. Farming started about 11,000 years ago, in several places on its own, and it was a trade-off: worse health for the first farmers, but far more people, and that surplus made towns, writing and states possible."`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes when telling this story",
          md: md`- **"Farming was invented once and spread everywhere."** It was invented several times independently.
- **"Cavemen" and dinosaurs together.** The last non-bird dinosaurs died about 66 million years before the first humans.
- **"Neanderthals were brutes."** They made tools, used fire, buried their dead and interbred with our ancestors.
- **Precise dates for prehistory.** Say "about" and "by at least"; new finds keep pushing dates back.
- **"Humans were happier as hunters" as settled fact.** It is a trade-off argument, not a finding.`,
        },
        {
          kind: "xref",
          to: "pl07.unintended-consequences",
          note: "Farming is history's largest example of unintended consequences: a sensible local choice (plant near the camp) that over millennia produced inequality, epidemics and states.",
        },
        {
          kind: "question",
          question: {
            id: "pl12-l01-p2",
            type: "short",
            prompt: md`Your nephew, aged 15, asks: "If hunting and gathering was healthier, why did everyone switch to farming?" Write the answer you would give him in 80 to 120 words, with the causal chain and the trade-off.`,
            rubric: [
              "States that the first farmers were often less healthy (shorter, more disease, narrower diet) than foragers.",
              "Explains that farming fed many more people per area, so farming societies grew.",
              "Explains that larger farming groups spread and outnumbered or absorbed foragers, so it spread through group size rather than individual happiness.",
              "Mentions the climate context (the stable climate after the Ice Age) or that once committed, communities could not easily go back.",
              "Clear, warm language for a teenager, 80 to 120 words.",
            ],
            modelAnswer: md`"Good question, and you are right that the first farmers were often shorter and sicker than hunters. But farming has one huge advantage: the same piece of land feeds many more people. After the Ice Age ended, about 11,700 years ago, the climate became stable enough for planting to work reliably. Farming villages grew bigger and bigger. When they met small groups of hunters, they usually outnumbered them, and the hunters either became farmers or moved away. And once a village had grown on farming, it could not go back: there were too many mouths to feed by hunting. So farming did not win because each person was happier. It won because farming groups grew larger."`,
            explanation: md`The key move is separating the individual (often worse off) from the group (larger and therefore dominant). That is the heart of the trade-off argument.`,
            concepts: ["pl12.farming-revolution", "pl12.costs-of-farming"],
            difficulty: 2,
          },
        },
        {
          kind: "explain",
          prompt: "Why could a farming village not simply go back to foraging after a few generations, even if life was harder?",
          answer: "Because its population had grown to a size that only farming could feed: the land around it could support far fewer foragers. Its people had also lost foraging skills and knowledge of wild foods, and their fields, stores and houses tied them to one place. Farming was a one-way door: each generation's choice to stay made the next generation more dependent on it.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl12-l01-q1",
      type: "order",
      prompt: "Put these in order, oldest first.",
      items: [
        "Oldest known fossils of Homo sapiens (Jebel Irhoud, Morocco)",
        "Main spread of modern humans out of Africa",
        "Neanderthals disappear",
        "The Ice Age ends and the Holocene begins",
        "Farming begins in the Fertile Crescent",
      ],
      explanation: md`About 300,000 years ago; about 70,000 to 50,000 years ago; about 40,000 years ago; about 11,700 years ago; about 11,500 years ago (9500 BCE).`,
      concepts: ["pl12.human-origins", "pl12.farming-revolution"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl12-l01-q2",
      type: "mcq",
      prompt: "Why did farming appear in several regions within a few thousand years of each other, after hundreds of thousands of years of foraging?",
      options: [
        "A single group invented it and spread the idea by trade",
        "The end of the Ice Age brought a warmer and, above all, more stable climate",
        "Humans only became intelligent enough about 12,000 years ago",
        "Wild animals had been hunted to extinction everywhere",
      ],
      answer: 1,
      explanation: md`The independent inventions cluster after the start of the stable Holocene. Our species had the same brain for far longer, and farming was invented separately, not spread from one source. Hunting pressure may have contributed locally, but not "everywhere".`,
      concepts: ["pl12.farming-revolution", "pl12.independent-domestication"],
      difficulty: 1,
    },
    {
      id: "pl12-l01-q3",
      type: "multi",
      prompt: "Which are well-supported costs of the early farming way of life? (Select all that apply.)",
      options: [
        "More infectious diseases, some caught from domesticated animals",
        "In many regions, shorter average height and more tooth decay",
        "The loss of all religion and ritual",
        "More inequality, visible in burials and houses",
        "Greater dependence on a few staple crops, so a failed harvest meant famine",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Ritual did not disappear; if anything, monuments such as Göbekli Tepe show it was central. The other four are standard findings, with the health effects varying by region.`,
      concepts: ["pl12.costs-of-farming"],
      difficulty: 2,
    },
    {
      id: "pl12-l01-q4",
      type: "mcq",
      prompt: "If early farmers were often less healthy than foragers, what best explains why farming spread?",
      options: [
        "Farmers individually lived longer",
        "Kings forced foragers to farm",
        "Farming fed many more people per area, so farming societies grew and outnumbered foragers",
        "Foraging was banned by religious authorities",
      ],
      answer: 2,
      explanation: md`Farming won at the level of the group: more food per square kilometre meant more people. There were no kings when farming began; states came thousands of years later.`,
      concepts: ["pl12.farming-revolution", "pl12.costs-of-farming"],
      difficulty: 2,
    },
    {
      id: "pl12-l01-q5",
      type: "mcq",
      prompt: "What makes Göbekli Tepe so important to the story of farming?",
      options: [
        "It is the oldest city in the world",
        "It was a large monumental project built around 9500 BCE by people who still lived largely by foraging",
        "It contains the first writing",
        "It proves farming started in Turkey and nowhere else",
      ],
      answer: 1,
      explanation: md`It shows foragers could organise big collective projects at the very start of farming. Whether it was a temple that pushed people to farm (Klaus Schmidt's idea) is debated.`,
      concepts: ["pl12.farming-revolution"],
      difficulty: 2,
    },
    {
      id: "pl12-l01-q6",
      type: "decision",
      prompt: md`A colleague says: "Farming was humanity's worst mistake, everyone agrees now." What is the best response?`,
      options: [
        { text: "Agree: the evidence settles it.", score: 0, feedback: "The health evidence is real, but whether it was a \"mistake\" is a value judgement, and many historians disagree." },
        { text: "Say it is a real argument (Diamond, Harari): the first farmers were often sicker and less equal, but farming fed far more people and made everything later possible, so it was a trade-off.", score: 1, feedback: "You keep the true part and correct the overreach." },
        { text: "Say it is nonsense: farming obviously made everyone better off.", score: 0.2, feedback: "That ignores solid skeletal and disease evidence." },
      ],
      explanation: md`The honest position: a trade-off with clear costs for early individuals and huge gains in scale for the group.`,
      concepts: ["pl12.costs-of-farming"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl12-l01-f1", front: "About how old is our species, Homo sapiens, and where did it appear?", back: "About 300,000 years old (fossils from Jebel Irhoud, Morocco); it appeared in Africa.", concepts: ["pl12.human-origins"] },
    { id: "pl12-l01-f2", front: "When did farming begin in the Fertile Crescent?", back: "About 11,500 years ago, around 9500 BCE.", concepts: ["pl12.farming-revolution"] },
    { id: "pl12-l01-f3", front: "Why did farming begin only after the Ice Age ended, about 11,700 years ago?", back: "The Holocene climate was stable enough that planting this year and harvesting later in the same place reliably paid off.", concepts: ["pl12.farming-revolution"] },
    { id: "pl12-l01-f4", front: "What does the independent invention of farming in several regions tell you?", back: "That farming was a common response to post-Ice Age conditions, not one lucky discovery spread from one place.", concepts: ["pl12.independent-domestication"] },
    { id: "pl12-l01-f5", front: "Name one crop domesticated independently outside the Fertile Crescent, and where.", back: "For example: maize in Mesoamerica (also rice in China, potatoes in the Andes, taro in New Guinea).", concepts: ["pl12.independent-domestication"] },
    { id: "pl12-l01-f6", front: "Farming and inequality: why does storable surplus create inequality?", back: "Stored grain can be owned, inherited, taxed or taken, so whoever controls it gains power.", concepts: ["pl12.farming-revolution"] },
    { id: "pl12-l01-f7", front: "Diamond's 1987 essay on farming: title and claim", back: "\"The Worst Mistake in the History of the Human Race\": early farmers were less healthy and less equal than foragers.", concepts: ["pl12.costs-of-farming"] },
    { id: "pl12-l01-f8", front: "If early farmers were sicker, why did farming spread?", back: "It fed far more people per area, so farming groups grew and outnumbered foragers.", concepts: ["pl12.costs-of-farming", "pl12.farming-revolution"] },
    { id: "pl12-l01-f9", front: "Göbekli Tepe: what and when?", back: "Monumental carved stone pillars in southeastern Turkey, from about 9500 BCE, built by people still largely foraging.", concepts: ["pl12.farming-revolution"] },
    { id: "pl12-l01-f10", front: "Diffusion or invention? Wheat farming reaching Greece from Anatolia.", back: "Diffusion: farmers moved and carried an existing package; Europe did not invent farming.", concepts: ["pl12.independent-domestication"] },
    { id: "pl12-l01-f11", front: "At a Kuwaiti family meal, how does the food tell the story of domestication?", back: "Rice from China, wheat from the Fertile Crescent, chicken from Southeast Asia, tomatoes from the Americas: one plate, several independent origins.", concepts: ["pl12.independent-domestication"] },
  ],
};

export default lesson;
