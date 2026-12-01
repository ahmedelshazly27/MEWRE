import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl12-l05",
  title: "The making of the modern world, and why the West rose when it did",
  summary:
    "From about 1450 to 1900: printing, the Renaissance and Reformation, ocean voyages and empires, the scientific revolution, the Enlightenment, the American and French revolutions and the Industrial Revolution; then the great question of why western Europe, a medieval backwater, came to dominate the world by 1900, with the main competing explanations.",
  minutes: 35,
  takeaway:
    "Western Europe's rise came late and fast: printing, ocean empires, science and the Enlightenment set the stage, and coal-powered industry after 1750 broke the old limits; why it happened there is still debated.",
  apply:
    "In one conversation this week where someone explains why a country is rich or poor with a single cause, offer one competing explanation from this lesson in a sentence (geography, institutions, coal and colonies, or culture), and note how they respond.",
  objectives: [
    "You can place the main events from printing (about 1450) to 1900 in order and explain how each prepared the next.",
    "You can explain what the Industrial Revolution changed: the escape from the old limit on living standards.",
    "You can state four competing explanations of the great divergence (geography, coal and colonies, institutions, culture) with the scholar behind each and its main weakness.",
    "You can say how the age of empires affected the Gulf, Asia and Africa, accurately and without taking sides.",
  ],
  concepts: [
    { id: "pl12.printing-revolution", name: "The printing revolution", description: "Gutenberg's movable-type press (Mainz, about 1450) made books and pamphlets cheap; it helped spread the Reformation, standardise knowledge and speed up science in Europe.", competency: "pl-history", related: ["pl12.song-innovation", "pl12.scientific-enlightenment"] },
    { id: "pl12.columbian-exchange", name: "The age of oceans and the Columbian exchange", description: "After 1492 and 1498 European ships linked the Americas, Africa and Asia: crops, animals and diseases crossed the oceans (Alfred Crosby's Columbian exchange), indigenous American populations collapsed, American silver flowed to China and about 12.5 million Africans were shipped across the Atlantic as slaves.", competency: "pl-history", related: ["pl12.great-divergence", "pl12.independent-domestication"] },
    { id: "pl12.scientific-enlightenment", name: "The scientific revolution and the Enlightenment", description: "From Copernicus (1543) to Newton (1687), the idea that nature follows mathematical laws found by experiment; in the 18th century the Enlightenment applied reason to government, religion and the economy, feeding the American (1776) and French (1789) revolutions.", competency: "pl-history", related: ["pl08.experimental-method", "pl12.great-divergence"] },
    { id: "pl12.industrial-revolution", name: "The Industrial Revolution", description: "Beginning in Britain about 1760 to 1840: machines, coal and steam replaced muscle, water and wood, and output per person began to grow every generation, escaping the old pattern in which gains were eaten by population growth.", competency: "pl-history", related: ["pl12.great-divergence", "pl07.reinforcing-loop"] },
    { id: "pl12.great-divergence", name: "The great divergence", description: "The question of why western Europe, not China, India or the Islamic world, broke into sustained growth and global dominance by 1900; main answers: geography (Diamond), coal and colonies (Pomeranz), institutions (Acemoglu and Robinson), culture and competition (Mokyr) and high wages with cheap coal (Allen).", competency: "pl-history", related: ["pl12.industrial-revolution", "pl12.columbian-exchange", "pl12.black-death", "pl02.survivorship-bias"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "From the printing press to the steam engine",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`The world you work in (fossil-fuel energy, nation-states, science, ministries, the English language, the 1899 agreement with Britain that shaped Kuwait's modern history) was made in these 450 years. And "why is the West rich?" is one of the most argued questions at any dinner. Knowing the main answers, and their weaknesses, lets you hold that conversation well and see through single-cause stories.`,
        },
        {
          kind: "timeline",
          title: "The making of the modern world",
          events: [
            { year: 1450, label: "Gutenberg's printing press", detail: "Mainz, Germany." },
            { year: 1492, label: "Columbus reaches the Caribbean", detail: "Vasco da Gama reaches India by sea in 1498." },
            { year: 1517, label: "Luther's Ninety-five Theses", detail: "The Protestant Reformation begins." },
            { year: 1543, label: "Copernicus: the sun at the centre", detail: "The scientific revolution begins." },
            { year: 1687, label: "Newton's Principia", detail: "Laws of motion and gravity." },
            { year: 1776, label: "American Declaration of Independence", detail: "Also Adam Smith's Wealth of Nations." },
            { year: 1789, label: "French Revolution", detail: "Then Napoleon (1799 to 1815)." },
            { year: 1830, label: "First inter-city railway", detail: "Liverpool to Manchester; steam everywhere." },
            { year: 1884, label: "Berlin Conference", detail: "European powers divide Africa." },
          ],
          caption: "Nine anchor events. The ones to know cold: 1492, 1517, 1687, 1776, 1789.",
        },
        {
          kind: "md",
          md: md`### Segment 1: printing, Renaissance and Reformation

Around **1450** in Mainz, **Johannes Gutenberg** combined metal movable type, oil-based ink and a press adapted from wine presses. China and Korea had printed for centuries, but Latin letters needed only a few dozen characters, so movable type paid off quickly. By 1500, presses were working in well over 200 European towns and had produced millions of books.

Printing fed two movements:

- The **Renaissance** (Italian for "rebirth"), from the 14th to the 16th century, starting in Italian city-states such as Florence: a revival of classical Greek and Latin learning (helped by Greek scholars fleeing the Ottoman advance and by earlier Latin translations from Arabic), humanist scholarship and art by figures such as Leonardo da Vinci and Michelangelo.
- The **Reformation**: in **1517** the German monk **Martin Luther** attacked the sale of indulgences by the Catholic Church. His pamphlets, printed in huge numbers, spread across Germany in weeks. Western Christianity split into Catholic and Protestant churches, followed by more than a century of religious wars, ending with the **Peace of Westphalia** in 1648, which historians often take as a milestone for the idea of sovereign states.

The deeper effect of printing: knowledge could now be copied exactly, compared, corrected and built on, which is one of the conditions for the scientific revolution.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Gutenberg and Luther?",
          md: md`**Johannes Gutenberg** (about 1400 to 1468) was a goldsmith from Mainz, in the Holy Roman Empire (a loose union of German states). He went bankrupt after printing his famous Bible (about 1455), but the technique spread rapidly. **Martin Luther** (1483 to 1546) was a German monk and professor at the University of Wittenberg. **What was going on:** the Catholic Church was the one religious authority in western Europe, and it raised money by selling indulgences (remissions of punishment for sins). Luther argued that salvation comes by faith, not by payments or works, and that the Bible, which he translated into German, is the final authority. **Why it matters:** the split he started reshaped European politics, education and, some argue, economic attitudes.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Printing in the Ottoman world: a debated story",
          md: md`You will hear that "the Ottomans banned printing for three centuries". The real picture is more complex. Jewish, Armenian and Greek communities printed in Istanbul from the 1490s. Printing in Arabic script by Muslims began only with Ibrahim Müteferrika's press, licensed in 1727. Why so late is debated: the influence of scribes and calligraphers, religious authorities' views on reproducing sacred text, the costs of Arabic-script type, and low demand are all proposed. Treat any single-cause version with caution; module pl14 returns to this.`,
        },
        {
          kind: "md",
          md: md`### Segment 2: oceans, empires and the Columbian exchange

In the 15th century the Ottomans, Venetians and Arab and Indian merchants controlled the profitable spice routes between Asia and Europe. **Portugal** and **Spain**, on Europe's Atlantic edge, looked for a way around. Bartolomeu Dias rounded the southern tip of Africa in 1488; **Vasco da Gama** reached Calicut in India in **1498**. Meanwhile **Christopher Columbus**, sailing for Spain in **1492** to reach Asia by going west, reached the Caribbean instead.

The Portuguese then tried to control Indian Ocean trade by force. In the Gulf, Afonso de Albuquerque seized **Hormuz** (1507, then firmly in 1515), and the Portuguese held it until a Persian and English force expelled them in 1622. Later the **Dutch** and **English East India Companies** (founded 1602 and 1600) took over much of this trade, and by the late 18th century the English company ruled large parts of India.

The historian Alfred Crosby called what followed in the Atlantic the **Columbian exchange** (1972):

- **To the Americas:** horses, cattle, wheat, sugar cane, and diseases (smallpox, measles) against which people had no immunity. Indigenous populations fell by perhaps 50 to 90 per cent within a century or two, mostly from disease, alongside conquest by the Spanish (Aztecs 1521, Incas 1530s).
- **From the Americas:** maize, potatoes, tomatoes, chillies, cacao, and **silver**, above all from Potosí (in today's Bolivia, from 1545). Much of that silver ended up in **China**, which wanted it for taxes and trade.
- **The Atlantic slave trade:** to work plantations, about **12.5 million** Africans were embarked for the Americas between the early 1500s and the 1860s; about 10.7 million survived the crossing. (Slave trades across the Sahara and the Indian Ocean, over many centuries, also took very large numbers; their size is much less certain.)`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Zheng He, and why does he matter here?",
          md: md`A Muslim court eunuch and admiral of Ming China (about 1371 to 1433). **When and where:** between 1405 and 1433 he led seven huge state-sponsored fleets across the Indian Ocean, to Southeast Asia, India, Hormuz, Aden, the Red Sea and East Africa; his largest ships were reported to be far bigger than anything in Europe (the exact sizes are debated). **What was going on:** the new Ming dynasty was displaying its power and collecting tribute. **Why it matters:** after 1433 the court stopped the voyages, partly because of cost and threats on the northern border. China had the ships to reach Europe decades before Europe reached Asia and chose not to. Historians use this as a key comparison: in fragmented Europe, a refused explorer (Columbus was turned down by Portugal) could find another sponsor; in unified China, one decision ended the whole effort.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Did Ahmad ibn Majid guide Vasco da Gama to India?",
          md: md`**Ahmad ibn Majid**, born in Julfar (today's Ras al-Khaimah, UAE), was a celebrated 15th-century Arab navigator who wrote manuals on Indian Ocean sailing. A story, going back to a 16th-century Arabic chronicle written in Mecca, says he piloted da Gama from Malindi to India in 1498. Most modern historians doubt it: Portuguese sources describe the pilot differently (often as a Gujarati Muslim), and the identification is not supported by contemporary evidence. Say: "Arab and Indian navigators knew the monsoon routes well, and da Gama hired a local pilot at Malindi; whether it was ibn Majid is doubtful."`,
        },
        {
          kind: "explain",
          prompt: "Why did Atlantic Europe, not the much richer Ming China or the Ottoman empire, go looking for new ocean routes?",
          answer: "Because Atlantic Europe was on the edge of the existing trade system and paid the highest prices for Asian goods through Muslim and Venetian middlemen, so a new route had a huge payoff for it. China and the Ottomans sat at the centre of profitable trade and had less reason to search; China stopped Zheng He's voyages in 1433. Europe's many competing states also meant an explorer turned down by one ruler could ask another. Being on the margin and fragmented gave Europe the motive and the many chances.",
        },
        {
          kind: "md",
          md: md`### Segment 3: science, Enlightenment and revolutions

- **The scientific revolution:** Nicolaus **Copernicus** put the sun, not the earth, at the centre (1543); **Galileo Galilei** turned the telescope on the sky (1609 to 1610) and was tried by the Roman Inquisition (1633); Johannes Kepler found that planets move in ellipses; Isaac **Newton**'s *Principia* (1687) explained the motion of planets and falling apples with the same laws. Learned societies such as London's **Royal Society** (1660) published, argued and tested. The core idea: nature follows **mathematical laws** that **experiment** can find, and authority must give way to evidence.
- **The Enlightenment** (roughly 1680 to 1800) applied that reason to society: John Locke on government by consent, Montesquieu on separating powers (1748), Voltaire on religious tolerance, **Adam Smith** on markets (*The Wealth of Nations*, 1776). Kant summed it up in 1784: "Sapere aude! Have courage to use your own understanding!"
- **Revolutions:** the **American** colonies declared independence from Britain in **1776** and wrote a constitution in 1787; the **French Revolution** of **1789** overthrew the absolute monarchy, declared the Rights of Man, then descended into the Terror (1793 to 1794) and Napoleon's empire. In **Haiti** (1791 to 1804), enslaved people rose up and founded the first state created by formerly enslaved people. Napoleon's invasion of **Egypt** in 1798 began a new period of European involvement in the Middle East (pl14).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Enlightenment, and who were its key figures?",
          md: md`**When and where:** an intellectual movement of about 1680 to 1800 in Britain, France, the German states, the Netherlands and the American colonies. **What was going on:** after the scientific revolution, and after a century of religious wars, educated people asked whether reason and evidence could improve government, law and the economy as Newton had improved physics. **Key figures:** John Locke (English, 1632 to 1704), Montesquieu and Voltaire (French), Immanuel Kant (German, 1724 to 1804) and the Scots David Hume and Adam Smith. **Why it matters:** ideas of rights, consent, tolerance, separation of powers and free markets came from here and shaped constitutions worldwide, including, through many routes, those of Arab states in the 20th century. Critics note that many Enlightenment thinkers excluded women, slaves and colonised peoples from the rights they proclaimed.`,
        },
        { kind: "xref", to: "pl08-l01", note: "How the experimental method works, from Ibn al-Haytham to Popper, is covered in pl08." },
      ],
    },
    {
      layer: "applied",
      title: "The Industrial Revolution and the great divergence",
      blocks: [
        {
          kind: "md",
          md: md`### Segment 4: the Industrial Revolution

For all of history before 1800, economies were stuck in what is often called the **Malthusian trap** (after Thomas Malthus, 1798): when output rose, population grew until incomes per person fell back near subsistence. Living standards could rise for a while (after the Black Death, for example) but never kept rising.

Between about **1760 and 1840**, **Britain** broke out:

1. **Cotton machines:** the spinning jenny (1760s) and Richard Arkwright's water frame (1769) multiplied the output of each worker; factories followed.
2. **Coal and steam:** Thomas Newcomen's steam engine (1712) pumped water from coal mines; **James Watt**'s separate condenser (patented 1769) made steam engines far more efficient and, from the 1780s, able to drive machines.
3. **Iron and railways:** cheap coal-smelted iron; the Liverpool and Manchester Railway (1830); steamships and the telegraph by mid-century.

The decisive change: **energy**. Before, all work came from muscle, wind, water and wood. Coal released the energy of ancient forests stored underground, far more than any land surface could grow each year. Output per person began to grow **every generation**, faster than population. Industrialisation spread to Belgium, France, Germany and the United States, then, after 1868, to Japan.`,
        },
        {
          kind: "chart",
          chart: "line",
          title: "World population, 10,000 BCE to 1900 (rounded estimates)",
          xKey: "year",
          xLabel: "Year (unevenly spaced)",
          yLabel: "Millions of people",
          series: [{ key: "pop", label: "World population (millions)" }],
          data: [
            { year: "10000 BCE", pop: 4 },
            { year: "5000 BCE", pop: 5 },
            { year: "3000 BCE", pop: 14 },
            { year: "1000 BCE", pop: 50 },
            { year: "1 CE", pop: 230 },
            { year: "1000", pop: 300 },
            { year: "1500", pop: 450 },
            { year: "1700", pop: 600 },
            { year: "1800", pop: 1000 },
            { year: "1900", pop: 1650 },
          ],
          caption: "Rounded from long-run estimates compiled by Our World in Data (HYDE and others). Early figures can differ between sources by a factor of two or more; the shape, not the exact numbers, is the point. Note the uneven spacing: the jump after 1800 is even steeper than it looks.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was James Watt?",
          md: md`A Scottish instrument maker (1736 to 1819) at the University of Glasgow. **When and what:** while repairing a model Newcomen engine in the 1760s, he saw that it wasted most of its fuel reheating the cylinder, and added a **separate condenser** (patent 1769). With the Birmingham manufacturer Matthew Boulton he built and sold engines from 1775, and later adapted them to turn wheels. **What was going on:** Britain had cheap coal, expensive labour and a growing market for cotton cloth. **Why he matters:** his engines made coal energy usable for factories, and later locomotives and ships. The unit of power, the watt, is named after him.`,
        },
        {
          kind: "explain",
          prompt: "Why was the switch from muscle, water and wood to coal the key to escaping the Malthusian trap?",
          answer: "Before coal, almost all energy came from what land could grow each year (food for people and animals, wood for heat) or from water and wind at fixed places, so more output meant more land, which was limited, and gains were eaten by population growth. Coal is stored energy from millions of years of plant growth, available in amounts no land surface could supply annually. With machines to turn it into work, output per person could keep growing faster than population for the first time.",
        },
        {
          kind: "md",
          md: md`### Segment 5: why the West? The main explanations

The **great divergence** is the name for how western Europe (and its offshoots) pulled ahead of the rest of the world between about 1500 and 1900. In 1000 CE it was a poor frontier; by 1900 European powers and the United States controlled most of the world. Why?

| Explanation | Scholar | The argument | Main weakness |
|---|---|---|---|
| **Geography** | Jared Diamond, *Guns, Germs, and Steel* (1997) | Eurasia had the most domesticable plants and animals and an east-west axis that let crops spread; so Eurasians got farming, states, germs and steel first. He adds that Europe's coastlines and mountains kept it divided into competing states. | Explains Eurasia versus the Americas well, but not Europe versus China, which shared the same advantages. |
| **Coal and colonies** | Kenneth Pomeranz, *The Great Divergence* (2000) | Around 1750 the richest parts of China (the Yangtze delta) and England were broadly similar. Britain was lucky: coal close to its industry, and the Americas supplying land-hungry goods (cotton, sugar, timber). | Later income estimates suggest Britain was already ahead by the 1600s or 1700s; the divergence may be earlier than he says. |
| **High wages, cheap energy** | Robert Allen (2009) | In Britain labour was dear and coal cheap, so it paid to invent machines that replaced workers with coal. Elsewhere, cheap labour made such machines unprofitable. | Explains where machines paid, less why the ideas existed to build them. |
| **Institutions** | Daron Acemoglu and James Robinson, *Why Nations Fail* (2012) | Inclusive institutions (secure property, limits on rulers, open markets) reward innovation; extractive ones do not. Events such as the Black Death, Atlantic trade and England's 1688 revolution strengthened merchants and limited kings. | Hard to test; critics say "good institutions" can be defined after the fact to fit whoever got rich. |
| **Culture and competition** | Joel Mokyr, *A Culture of Growth* (2016) | A competitive European "republic of letters" and the Enlightenment belief that useful knowledge should be shared and applied produced the stream of inventions. | Culture is hard to measure, and many cultures valued learning. |

Most historians now combine several: **deep** advantages (geography, a divided Europe with competing states) and **late, contingent** ones (coal, colonies, the 18th-century culture of invention).`,
        },
        {
          kind: "matrix",
          title: "Mapping the explanations of the great divergence",
          xAxis: ["Deep roots (centuries or millennia)", "Late and contingent (after about 1700)"],
          yAxis: ["Material: geography, resources, prices", "Human-made: institutions, ideas"],
          cells: [
            { label: "Institutions and fragmentation", detail: "Acemoglu and Robinson; Europe's competing states since Rome's fall (also Diamond's and Mokyr's point)." },
            { label: "Culture of useful knowledge", detail: "Mokyr: the Enlightenment's industrious republic of letters." },
            { label: "Geography", detail: "Diamond: domesticable species, the axis of Eurasia." },
            { label: "Coal, colonies and prices", detail: "Pomeranz: coal and the Americas. Allen: high wages and cheap coal." },
          ],
          caption: "Top row: human-made causes; bottom row: material causes. The explanations are not exclusive; the debate is about weights.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Pomeranz, Acemoglu and Robinson?",
          md: md`**Kenneth Pomeranz** (born 1958) is an American historian of China at the University of Chicago. His 2000 book started the "California school" of comparisons that measure Europe against the richest parts of Asia rather than Asia as a whole. **Daron Acemoglu** (born 1967, Turkish-American, at MIT) and **James Robinson** (born 1960, British, at the University of Chicago) are economists and political scientists; with Simon Johnson they shared the 2024 Nobel prize in economics for research on how institutions shape prosperity. **Why they matter:** their books are the two most cited modern answers to "why the West?", and they disagree about timing and cause.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "What is still argued over",
          md: md`- **When the divergence began:** income reconstructions by Stephen Broadberry and colleagues suggest Britain and the Netherlands were richer than the richest parts of China by around 1700 or earlier; Pomeranz's camp disputes the data. The debate is open.
- **How much empire paid for industry:** some historians (for example Eric Williams, 1944, on slavery and British capitalism) argue colonial profits were central; others argue they were too small relative to the economy to explain it. Both positions are held by serious scholars.
- **Weber's Protestant ethic** (1905), the idea that Protestant values drove capitalism, is popular but weakly supported by later evidence.`,
        },
        {
          kind: "scenario",
          scenario: "pl12-s1",
        },
      ],
    },
    {
      layer: "field",
      title: "The world in 1900, and using it in conversation",
      blocks: [
        {
          kind: "md",
          md: md`### The world in 1900

Industrial power became military power. Britain defeated Qing China in the **Opium War** (1839 to 1842) and took Hong Kong. European states divided almost all of Africa among themselves after the **Berlin Conference** (1884 to 1885). Japan, after the **Meiji Restoration** of 1868, industrialised deliberately and within 40 years defeated Russia (1905), a useful counter-example to any purely geographic or cultural explanation. In the Gulf, Britain secured treaties with local rulers to protect its route to India; Kuwait's 1899 agreement with Britain belongs to this period (module pl14 tells that story).

By 1900 world population had reached about 1.6 billion, steam and telegraph connected the continents, and the European empires were at their peak. Within twenty years, the First World War would begin to break them (module pl13).

**Say it well:** "In the year 1000 Europe was the backward edge of the world. By 1900 it ran most of it. Historians argue about why: geography, coal and colonies, institutions, culture. My view is that you need several of them; no single one explains why China, which invented printing and gunpowder, didn't get there first."`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the Opium War and the Meiji Restoration?",
          md: md`**The Opium War (1839 to 1842):** British merchants sold opium grown in British India to China to pay for tea; when the Qing government confiscated and destroyed it, Britain went to war, won with steam-powered gunboats, and imposed the Treaty of Nanjing (1842), opening ports and ceding Hong Kong. Chinese historians mark it as the start of a "century of humiliation". **The Meiji Restoration (1868):** after American warships forced Japan to open its ports (1853 to 1854), a group of reformers restored power to the emperor (Meiji) and rapidly built railways, factories, schools, a conscript army and a constitution (1889). **Why they matter:** they show two responses to Western industrial power in the same region, with very different outcomes.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Pitfalls in the \"why the West\" conversation",
          md: md`- **Survivorship bias:** telling the story backwards from the winner makes every European event look like a step to success, and ignores Europe's many failures.
- **Racial or innate explanations:** rejected by historians. Societies that were behind in 1000 were ahead by 1800 and the reverse: whatever changed in 800 years was not biology.
- **One-cause stories**, in either direction ("it was all science" or "it was all plunder"): each has a part of the truth.
- **Taking sides on empire:** describe what happened and what historians argue, including the costs to colonised peoples, without slogans.`,
        },
        { kind: "xref", to: "pl02.survivorship-bias", note: "Reading history backwards from the winner is survivorship bias at the scale of civilisations." },
        {
          kind: "question",
          question: {
            id: "pl12-l05-p1",
            type: "short",
            prompt: md`At a dinner, a guest says: "The West got rich because it robbed its colonies, full stop." Another says: "No, it was science and freedom." Write what you would say in 100 to 150 words: fair to both, accurate, and showing the main explanations historians use.`,
            rubric: [
              "Acknowledges what is true in each claim (colonial extraction and slavery were real and profitable; science, institutions and the Enlightenment mattered).",
              "Names at least three explanations from the lesson (geography, coal and colonies, high wages and cheap energy, institutions, culture of knowledge) with at least one scholar.",
              "Uses at least one comparison or test (for example China had inventions but not sustained growth; Spain had the largest silver empire but did not industrialise first; Japan industrialised after 1868).",
              "Concludes that historians combine several causes, without taking a political side.",
              "Calm, conversational, 100 to 150 words.",
            ],
            modelAnswer: md`"You are both partly right. Empire and slavery were real and hugely profitable, and Pomeranz argues Britain's colonies, plus cheap coal, were what let it break away from China around 1800. But plunder alone does not explain it: Spain had the biggest silver empire in history and was not the first to industrialise. Science and freer institutions mattered too: Acemoglu and Robinson stress limits on kings and secure property, Mokyr a culture that turned knowledge into machines, and Robert Allen the fact that in Britain wages were high and coal cheap, so machines paid. And Japan, with no empire at first, industrialised within a generation after 1868. So most historians today combine several of these. The interesting argument is about the weights."`,
            explanation: md`The strongest answers use comparisons (Spain, China, Japan) to test single causes and keep a neutral tone.`,
            concepts: ["pl12.great-divergence", "pl12.columbian-exchange"],
            difficulty: 3,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a friend, without jargon, what the Industrial Revolution changed that no earlier boom (Song China, the Abbasid golden age, Renaissance Italy) had changed.",
          keyPoints: [
            "Before about 1800, when output rose, population grew until incomes per person fell back (the Malthusian trap).",
            "Earlier booms raised living standards for a while but did not keep them rising.",
            "Britain switched from muscle, water and wood to coal and steam, an energy source far larger than what land could grow each year.",
            "With machines and coal, output per person grew faster than population every generation, and the growth spread to other countries.",
            "Why it happened in Britain first is debated: coal, high wages, colonies, institutions and a culture of useful knowledge all appear in the explanations.",
          ],
        },
        { kind: "widget", widget: "concept-map", props: { module: "pl12" }, caption: "The ideas of this module and how they connect." },
        { kind: "sources", refs: ["pl12-r1", "pl12-r6", "pl12-r7", "pl12-r8", "pl12-r9", "pl12-r10"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl12-s1",
      title: "The \"why the West\" conversation",
      context: md`You are at a diwaniya with friends and a visiting European engineer. The talk turns to why Europe industrialised first. You want to be accurate, fair and interesting, not to win.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The visitor says: "It is simple. Europe had science and rational thinking; the rest of the world did not." Everyone looks at you. What do you say first?`,
          choices: [
            { text: "Agree that science mattered, then add that for most of the medieval period the leaders in science were in Baghdad, Cairo and Song China, so the question is why the lead moved.", next: "n2", score: 10, feedback: "You keep the true part, add facts and turn a claim into a better question." },
            { text: "Tell him he is a colonialist and the West only got rich by stealing.", next: "n2", score: 2, feedback: "A slogan answering a slogan. It ends the conversation and is itself only part of the truth." },
            { text: "Stay silent to avoid conflict.", next: "n2", score: 3, feedback: "Polite, but you miss the chance to bring better facts into the room." },
          ],
        },
        n2: {
          md: md`A friend asks: "So why did the lead move? Song China had printing and gunpowder." Which answer do you give?`,
          choices: [
            { text: "Give two or three explanations with names: Pomeranz on coal and colonies, Acemoglu and Robinson on institutions, Mokyr on a competitive culture of useful knowledge, and say historians combine them.", next: "n3", score: 10, feedback: "Clear, sourced and honest about the debate." },
            { text: "Say it was all geography, as Jared Diamond showed.", next: "n3", score: 4, feedback: "Diamond explains Eurasia versus the Americas well, but not Europe versus China, which shared the same advantages." },
            { text: "Say Europeans were simply smarter.", next: "n3", score: 0, feedback: "Rejected by historians: the lead switched within centuries, which no innate difference can explain." },
          ],
        },
        n3: {
          md: md`The visitor pushes back: "But China could have gone to Europe. Why didn't it?" You remember Zheng He. What do you say?`,
          choices: [
            { text: "Explain that Ming fleets reached Arabia and East Africa between 1405 and 1433, then the court stopped them; in divided Europe, a refused explorer like Columbus could find another king, so competition between states kept exploration going.", score: 10, feedback: "An excellent, concrete comparison that supports the fragmentation argument without overclaiming." },
            { text: "Say the Chinese were not interested in the outside world.", score: 3, feedback: "Too sweeping: China traded widely and sent huge fleets; the decision to stop was political and specific." },
            { text: "Say China did reach Europe and America first.", score: 0, feedback: "Claims that Chinese fleets reached America in 1421 are not accepted by historians." },
          ],
        },
      },
      concepts: ["pl12.great-divergence", "pl12.song-innovation", "pl12.columbian-exchange"],
    },
  ],
  quiz: [
    {
      id: "pl12-l05-q1",
      type: "order",
      prompt: "Put these in order, oldest first.",
      items: [
        "Gutenberg's printing press in Mainz",
        "Columbus reaches the Caribbean",
        "Luther's Ninety-five Theses",
        "Newton's Principia",
        "The French Revolution",
        "The Liverpool and Manchester Railway opens",
      ],
      explanation: md`About 1450; 1492; 1517; 1687; 1789; 1830.`,
      concepts: ["pl12.printing-revolution", "pl12.scientific-enlightenment", "pl12.industrial-revolution"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl12-l05-q2",
      type: "mcq",
      prompt: "What made the Industrial Revolution different from all earlier economic booms?",
      options: [
        "It was the first time anyone invented machines",
        "Output per person kept rising faster than population, because coal and machines broke the dependence on land, muscle and wood",
        "It made all workers immediately richer",
        "It started in China",
      ],
      answer: 1,
      explanation: md`Earlier booms ended in the Malthusian trap. Coal-powered machines let output per person keep growing. Workers' living standards in early industrial Britain rose slowly and conditions were often harsh.`,
      concepts: ["pl12.industrial-revolution"],
      difficulty: 2,
    },
    {
      id: "pl12-l05-q3",
      type: "mcq",
      prompt: "Which explanation of the great divergence stresses coal near industry and the land resources of the Americas, and argues that England and the Yangtze delta were similar until about 1750?",
      options: ["Jared Diamond's", "Kenneth Pomeranz's", "Max Weber's", "Acemoglu and Robinson's"],
      answer: 1,
      explanation: md`Pomeranz, The Great Divergence (2000). Diamond stresses deep geography, Weber Protestant values, Acemoglu and Robinson institutions.`,
      concepts: ["pl12.great-divergence"],
      difficulty: 2,
    },
    {
      id: "pl12-l05-q4",
      type: "mcq",
      prompt: "What is the main weakness of Diamond's geographic explanation as an answer to \"why Europe rather than China?\"",
      options: [
        "It ignores the Americas",
        "Europe and China shared the same Eurasian advantages, so geography of domestication cannot explain the difference between them",
        "Diamond never wrote about Europe",
        "It relies on racial differences",
      ],
      answer: 1,
      explanation: md`Diamond's argument is strong for Eurasia versus other continents. For Europe versus China he adds fragmentation, which overlaps with other explanations.`,
      concepts: ["pl12.great-divergence"],
      difficulty: 2,
    },
    {
      id: "pl12-l05-q5",
      type: "multi",
      prompt: "Which were part of the Columbian exchange? (Select all that apply.)",
      options: [
        "Potatoes and maize spreading to Europe, Africa and Asia",
        "Smallpox and measles devastating the Americas",
        "Coffee reaching Yemen from Brazil",
        "Horses and cattle introduced to the Americas",
        "American silver flowing, much of it, to China",
      ],
      answer: [0, 1, 3, 4],
      explanation: md`Coffee went the other way: from Ethiopia and Yemen to the rest of the world, and later to Brazil.`,
      concepts: ["pl12.columbian-exchange"],
      difficulty: 2,
    },
    {
      id: "pl12-l05-q6",
      type: "decision",
      prompt: md`A colleague asks for "the one reason Europe got ahead" for a presentation slide. What do you advise?`,
      options: [
        { text: "Give a single cause, such as \"the scientific revolution\", because slides should be simple.", score: 0.3, feedback: "Simple but misleading: it does not explain why science took off there and then, and ignores coal and empire." },
        { text: "Use one slide with three or four labelled explanations (geography, coal and colonies, institutions, culture of knowledge), one line each, and a note that historians combine them.", score: 1, feedback: "Still simple, and honest about a real debate." },
        { text: "Tell them the question is too political to put on a slide.", score: 0.2, feedback: "It is a mainstream academic question; it can be presented neutrally." },
      ],
      explanation: md`Simplicity and honesty are compatible: name the main explanations and say they are combined.`,
      concepts: ["pl12.great-divergence"],
      difficulty: 2,
    },
    {
      id: "pl12-l05-q7",
      type: "mcq",
      prompt: "Why do historians often contrast Zheng He's voyages (1405 to 1433) with Columbus's?",
      options: [
        "Zheng He's ships were smaller",
        "In unified Ming China one court decision ended the voyages, while in divided Europe a refused explorer could find another sponsor",
        "Zheng He reached America first",
        "Columbus was Chinese",
      ],
      answer: 1,
      explanation: md`It illustrates the argument that competition among European states kept exploration and innovation going.`,
      concepts: ["pl12.great-divergence", "pl12.columbian-exchange"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl12-l05-f1", front: "Why did Gutenberg's movable type spread faster in Europe than movable type had in China?", back: "Latin script needs only a few dozen characters, so movable type paid off quickly; Chinese needs thousands.", concepts: ["pl12.printing-revolution"] },
    { id: "pl12-l05-f2", front: "How did printing help the Reformation after 1517?", back: "Luther's pamphlets were printed in huge numbers and spread across Germany in weeks, faster than authorities could suppress them.", concepts: ["pl12.printing-revolution"] },
    { id: "pl12-l05-f3", front: "Which came first: Columbus reaching the Caribbean or Vasco da Gama reaching India?", back: "Columbus, 1492; da Gama, 1498.", concepts: ["pl12.columbian-exchange"] },
    { id: "pl12-l05-f4", front: "The Columbian exchange: the biggest effect on the Americas", back: "Old World diseases (smallpox, measles) killed perhaps 50 to 90 per cent of indigenous people within a century or two.", concepts: ["pl12.columbian-exchange"] },
    { id: "pl12-l05-f5", front: "How many Africans were embarked in the Atlantic slave trade?", back: "About 12.5 million (about 10.7 million survived the crossing), early 1500s to 1860s.", concepts: ["pl12.columbian-exchange"] },
    { id: "pl12-l05-f6", front: "The Malthusian trap", back: "Before about 1800, gains in output led to population growth until income per person fell back near subsistence.", concepts: ["pl12.industrial-revolution"] },
    { id: "pl12-l05-f7", front: "Why was coal the key to the Industrial Revolution?", back: "It supplied far more energy than land could grow each year, so output per person could outgrow population.", concepts: ["pl12.industrial-revolution"] },
    { id: "pl12-l05-f8", front: "Pomeranz's explanation of the great divergence in one line", back: "Britain and the Yangtze delta were similar until about 1750; Britain broke out thanks to nearby coal and the resources of its American colonies.", concepts: ["pl12.great-divergence"] },
    { id: "pl12-l05-f9", front: "Acemoglu and Robinson's explanation in one line", back: "Inclusive institutions (secure property, limits on rulers, open markets) reward innovation; extractive ones block it.", concepts: ["pl12.great-divergence"] },
    { id: "pl12-l05-f10", front: "Robert Allen's explanation of why industry began in Britain", back: "Wages were high and coal cheap, so machines that replaced workers with coal were profitable there first.", concepts: ["pl12.great-divergence", "pl12.industrial-revolution"] },
    { id: "pl12-l05-f11", front: "When does the institutions explanation of the great divergence fail?", back: "When \"good institutions\" are defined after the fact as whatever the winners had; it is hard to test in advance.", concepts: ["pl12.great-divergence"] },
    { id: "pl12-l05-f12", front: "Counterfactual: if the Ming had continued Zheng He's voyages after 1433, what might have changed?", back: "Open question; historians use it to argue that unified China could stop exploration with one decision, while competing European states could not.", concepts: ["pl12.great-divergence"] },
  ],
};

export default lesson;
