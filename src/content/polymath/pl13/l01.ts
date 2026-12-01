import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl13-l01",
  title: "The First World War and the end of four empires",
  summary:
    "The world of empires in 1900; how a murder in Sarajevo in 1914 became a world war; the collapse of the German, Austro-Hungarian, Russian and Ottoman empires; and how the Ottoman Arab lands were divided after 1918 (the Hussein-McMahon letters, Sykes-Picot, the Balfour Declaration, the mandates, new states), with what it meant for the Gulf and Kuwait.",
  minutes: 35,
  takeaway:
    "A local crisis in 1914 became a world war because alliances, mobilisation plans and nationalism linked everyone; the war destroyed four empires, and the Middle East's modern map was drawn from the Ottoman ruins.",
  apply:
    "This week, when someone at work or a diwaniya blames 'Sykes-Picot' for a Middle East problem, ask one question: which border, drawn when, and by whom? Then explain in two sentences that the 1916 plan was only the start, and that the mandates, the Cairo and Uqair meetings and later wars drew most of the lines. Note how the conversation changed.",
  objectives: [
    "You can describe the world of empires in 1900 and explain how the July crisis of 1914 turned a regional murder into a world war.",
    "You can name the four empires that collapsed (German, Austro-Hungarian, Russian, Ottoman) and say what replaced each.",
    "You can explain the three conflicting wartime promises over the Arab lands (Hussein-McMahon, Sykes-Picot, Balfour) and the mandate system that followed.",
    "You can say how the war and its settlement shaped the Gulf and Kuwait, and use the story accurately in conversation.",
  ],
  concepts: [
    { id: "pl13.july-crisis", name: "The July crisis and the alliance system", description: "How the assassination of Archduke Franz Ferdinand (28 June 1914) became a general European war within six weeks: alliance commitments, mobilisation timetables, nationalism and miscalculation.", competency: "pl-history", related: ["pl13.four-empires", "pl06.credible-commitment"] },
    { id: "pl13.four-empires", name: "The end of four empires", description: "The First World War destroyed the German, Austro-Hungarian, Russian and Ottoman empires, replacing them with republics, new nation states, the Soviet Union and (in the Arab lands) League of Nations mandates.", competency: "pl-history", related: ["pl13.july-crisis", "pl13.mandates", "pl13.russian-revolution"] },
    { id: "pl13.wartime-promises", name: "Three wartime promises", description: "Britain's overlapping commitments: the Hussein-McMahon letters (1915 to 1916) to the Sharif of Mecca, the Sykes-Picot agreement (1916) with France, and the Balfour Declaration (1917) supporting a Jewish national home in Palestine.", competency: "pl-history", related: ["pl13.mandates"] },
    { id: "pl13.mandates", name: "The mandate system and the new Middle East", description: "After 1918 the League of Nations assigned former Ottoman Arab lands as mandates: Syria and Lebanon to France; Iraq, Palestine and Transjordan to Britain. Borders were set at San Remo (1920), Cairo (1921), Uqair (1922) and Lausanne (1923).", competency: "pl-history", related: ["pl13.wartime-promises", "pl13.four-empires"] },
    { id: "pl13.versailles", name: "The Versailles settlement", description: "The 1919 peace with Germany (war guilt clause, reparations, territorial losses, the League of Nations): resented in Germany and judged by many historians as too harsh to accept and too weak to enforce.", competency: "pl-history", related: ["pl13.four-empires", "pl07.unintended-consequences"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "The world before, the war, and the fall of empires",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Almost every big conversation about the modern Middle East, from Iraq's borders to Palestine to Kuwait's own frontiers, goes back to the decade 1914 to 1924. People quote "Sykes-Picot" constantly, usually wrongly. If you know the story in the right order, with the names and the competing promises, you can say something precise where others repeat slogans.`,
        },
        {
          kind: "timeline",
          title: "From empires to mandates, 1899 to 1924",
          events: [
            { year: 1899, label: "Kuwait's agreement with Britain", detail: "Sheikh Mubarak Al-Sabah signs an exclusive agreement with Britain (January 1899)." },
            { year: 1914, label: "Sarajevo; the war begins", detail: "Archduke Franz Ferdinand is shot on 28 June; by early August the great powers are at war. The Ottoman Empire joins Germany in November." },
            { year: 1916, label: "Sykes-Picot; the Arab Revolt", detail: "Britain and France secretly divide the Ottoman Arab lands on paper (May); Sharif Hussein launches the Arab Revolt (June)." },
            { year: 1917, label: "Balfour Declaration; Russian revolutions", detail: "Britain supports a Jewish national home in Palestine (2 November). The Tsar falls (March) and the Bolsheviks take power (November)." },
            { year: 1918, label: "Armistice", detail: "Fighting ends on 11 November. The German, Austro-Hungarian and Russian empires have already collapsed." },
            { year: 1919, label: "Versailles", detail: "The peace treaty with Germany is signed on 28 June 1919, five years to the day after Sarajevo." },
            { year: 1920, label: "San Remo mandates", detail: "The Allies assign Syria and Lebanon to France, and Iraq and Palestine to Britain." },
            { year: 1923, label: "Lausanne; Republic of Turkey", detail: "The Treaty of Lausanne fixes Turkey's borders; Mustafa Kemal proclaims the Republic (29 October)." },
            { year: 1924, label: "Caliphate abolished", detail: "The Turkish Grand National Assembly abolishes the Ottoman caliphate (March 1924)." },
          ],
          caption: "Anchor dates to remember: 1914, 1916, 1918, 1923. The rest you can place relative to them.",
        },
        {
          kind: "md",
          md: md`### The world before: an age of empires

In 1900 most of the world was ruled from a handful of capitals. **Britain** ran the largest empire in history, from India to Egypt to Canada, and its navy controlled the sea routes, including the Gulf. **France** held much of North and West Africa and Indochina. On the continent of Europe, four old dynastic empires sat side by side: **Germany** (united only in 1871, fast-growing, industrial and ambitious), **Austria-Hungary** (a patchwork of a dozen nationalities ruled from Vienna), **Russia** (vast, agricultural, autocratic) and the **Ottoman Empire** (ruling Anatolia and most Arab lands from Istanbul, and shrinking).

Three forces were pulling at this order:

- **Nationalism:** the idea that each people (Serbs, Poles, Czechs, Arabs, Turks) should have its own state. For multinational empires this was dynamite.
- **Rivalry and arms races:** Germany built a battle fleet to challenge Britain's; the armies of Europe grew and drew up detailed mobilisation timetables.
- **Alliances:** by 1907 Europe had split into two camps: the **Triple Alliance** (Germany, Austria-Hungary, Italy) and the **Triple Entente** (France, Russia, Britain). These were meant to deter war. In 1914 they spread it.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Ottoman Empire in 1900?",
          md: md`**When and where:** founded around 1300 in north-west Anatolia, it took Constantinople (Istanbul) in 1453 and by the 1500s ruled from the Balkans to Iraq, Egypt and the Hijaz, including Mecca and Medina. **What was going on:** by 1900 it had lost most of its European lands to new nations (Greece, Serbia, Bulgaria) and was in debt to European banks. The sultan also claimed the title of **caliph**, leader of Sunni Muslims. **In 1908** a group of reforming officers, the **Young Turks** (the Committee of Union and Progress), forced the sultan to restore a constitution and soon ran the state. **Why it matters here:** in 1914 the Young Turk leaders took the empire into the war on Germany's side. Defeat ended six centuries of Ottoman rule and opened the Arab lands to Britain and France.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Sheikh Mubarak, and what was the 1899 agreement?",
          md: md`**Sheikh Mubarak Al-Sabah** (ruled 1896 to 1915), often called Mubarak the Great, was ruler of Kuwait at a time when the Ottomans claimed authority over the town and other powers, including Germany with its planned Berlin to Baghdad railway, were interested in the Gulf. **In January 1899** he signed an agreement with Britain: Kuwait would not cede territory or deal with other foreign powers without British consent, and Britain would protect it. **Why it matters:** when war came in 1914 and the Ottomans joined Germany, Kuwait was already tied to Britain. That is why Kuwait emerged from the war under British protection rather than inside a new Iraq. The full Kuwait story is in the module on the Arab and Islamic world.`,
        },
        {
          kind: "md",
          md: md`### The July crisis: six weeks from a murder to a world war

On **28 June 1914**, **Archduke Franz Ferdinand**, heir to the throne of Austria-Hungary, was shot dead in **Sarajevo** (in Bosnia, which Austria-Hungary had annexed in 1908) by **Gavrilo Princip**, a 19-year-old Bosnian Serb nationalist linked to a secret Serbian society. What followed is called the **July crisis**:

1. Austria-Hungary, backed by a German promise of support (the so-called "blank cheque"), sent Serbia an ultimatum designed to be hard to accept, and declared war on 28 July.
2. **Russia**, protector of Serbia and fellow Slavs, began to mobilise.
3. **Germany's** war plan (the Schlieffen Plan) assumed a two-front war and required knocking out France quickly by marching through neutral **Belgium**. Once Russia mobilised, Germany felt it had to strike west first. It declared war on Russia (1 August) and France (3 August).
4. The invasion of Belgium brought **Britain** in on 4 August.
5. The **Ottoman Empire** signed a secret alliance with Germany and entered the war in **November 1914**.

No single leader planned a four-year world war. Each took steps that seemed defensive or reasonable on their own, and the alliances and timetables turned those steps into a chain.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Franz Ferdinand, and why did Serbia matter?",
          md: md`**Archduke Franz Ferdinand** (1863 to 1914) was the nephew and heir of the elderly emperor **Franz Joseph** of Austria-Hungary, a state that ruled Germans, Hungarians, Czechs, Poles, Croats, Serbs and others. **What was going on:** Serbia, independent since the nineteenth century, had grown after two Balkan wars (1912 to 1913) and many Serbs dreamed of uniting all South Slavs, including those inside Austria-Hungary. Vienna saw Serbia as a threat to the empire's survival. **Why it matters:** the murder gave Austria-Hungary's hawks a reason to crush Serbia, and Russia's commitment to Serbia meant a local war could not stay local.`,
        },
        {
          kind: "flow",
          title: "The causal chain of 1914",
          steps: [
            { label: "Nationalism in the Balkans", detail: "Serbs and other South Slavs inside Austria-Hungary" },
            { label: "Two alliance blocs", detail: "Germany and Austria-Hungary against France, Russia and Britain" },
            { label: "Sarajevo, 28 June", detail: "The heir to Austria-Hungary is killed" },
            { label: "Ultimatum and mobilisation", detail: "Austria-Hungary attacks Serbia; Russia mobilises; Germany's plan goes through Belgium" },
            { label: "General war, August 1914", detail: "Britain joins; the Ottomans follow in November" },
            { label: "Four empires fall by 1922", detail: "German, Austro-Hungarian, Russian, Ottoman" },
          ],
          caption: "Historians still debate the weight of each link. Fritz Fischer (1961) put most blame on German aims; Christopher Clark (2012) describes leaders across Europe as 'sleepwalkers'.",
        },
        {
          kind: "explain",
          prompt: "Why did the murder of one archduke in Sarajevo lead Britain, which had no direct interest in Serbia, into war within six weeks?",
          answer: "Because the alliances and war plans linked the crises together. Russia backed Serbia, so Austria-Hungary's attack brought Russian mobilisation. Germany's only plan for a two-front war was to defeat France first by going through Belgium. Britain had guaranteed Belgian neutrality and feared German domination of the continent, so the invasion of Belgium brought it in. Each step followed from commitments made earlier, which is why the chain moved so fast.",
        },
        {
          kind: "md",
          md: md`### The war itself, in one paragraph

The quick war everyone expected did not happen. On the **Western Front** in France and Belgium, machine guns, barbed wire and artillery produced **trench warfare**: millions died for a few kilometres (the Somme in 1916 alone cost more than a million casualties on both sides). The war spread to the Eastern Front, Italy, the Balkans, Africa and the Middle East: the Ottomans fought the British at **Gallipoli** (1915, a costly Allied failure and a founding story for modern Turkey), in **Mesopotamia** (Iraq, where a British force surrendered at Kut in 1916 before Baghdad fell in 1917), and in **Palestine and Syria** (Jerusalem fell to the British in December 1917). The **United States** joined in 1917; Russia, in revolution, left in early 1918. Exhausted and blockaded, Germany accepted an **armistice on 11 November 1918**. Roughly 9 to 10 million soldiers died, with millions of civilians, and the influenza pandemic of 1918 to 1920 killed tens of millions more.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Death tolls are estimates",
          md: md`Military deaths in the First World War are usually given as about 9 to 11 million, depending on the source and on how deaths from disease and among colonial troops are counted. Estimates for the 1918 influenza pandemic range very widely, from about 17 million to 50 million or more. Say "around ten million soldiers" and "tens of millions from flu", not a precise figure.`,
        },
        {
          kind: "md",
          md: md`### Four empires fall

| Empire | How it ended | What replaced it |
|---|---|---|
| **Russian** | Revolutions of 1917; the Tsar abdicated in March and the Bolsheviks seized power in November | Civil war, then the **Soviet Union** (1922); Finland, Poland and the Baltic states became independent |
| **German** | Revolution in November 1918; Kaiser Wilhelm II abdicated and fled to the Netherlands | The **Weimar Republic**, burdened by the Versailles treaty |
| **Austro-Hungarian** | Broke apart along national lines in October and November 1918 | **Austria**, **Hungary**, **Czechoslovakia**, **Yugoslavia**; lands to Poland, Romania and Italy |
| **Ottoman** | Defeated in 1918; occupied; a Turkish national movement fought on until 1922 | The **Republic of Turkey** (1923); the Arab provinces became **mandates** and new states |

The peace with Germany, the **Treaty of Versailles** (1919), took territory, limited the army, demanded **reparations** and included the "war guilt" clause (Article 231). It also created the **League of Nations**. The American president **Woodrow Wilson** had promised a peace based on **self-determination**, the right of peoples to choose their own government. In practice it applied mainly in Europe; in the colonies and the Arab lands, the victors kept control.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Woodrow Wilson, and what was the League of Nations?",
          md: md`**Woodrow Wilson** was president of the United States from 1913 to 1921. In January 1918 he set out **Fourteen Points** for peace, including open diplomacy, free trade and self-determination for peoples, which raised hopes from Cairo to Korea. **The League of Nations** (founded 1920, based in Geneva) was meant to keep peace through collective security: members would act together against an aggressor. **What went wrong:** the US Senate refused to join, Germany and the Soviet Union were at first excluded, and the League had no army. **Why it matters here:** the League gave Britain and France a legal form, the **mandate**, to rule former Ottoman lands, officially "until such time as they are able to stand alone".`,
        },
        {
          kind: "explain",
          prompt: "Why did Wilson's principle of self-determination create disappointment in the Arab world and in the colonies after 1919?",
          answer: "Because the victors applied it selectively. New nation states were created in Europe from the ruins of the Austro-Hungarian and Russian empires, but the Arab provinces of the Ottoman Empire were placed under British and French mandates, and the colonial empires stayed intact. People who had heard the promise of self-determination saw it denied to them, which fed nationalist movements in Egypt, Iraq, Syria, India and elsewhere in the 1920s.",
        },
      ],
    },
    {
      layer: "applied",
      title: "The Arab lands: three promises and a new map",
      blocks: [
        {
          kind: "md",
          md: md`### Three promises for one territory

During the war Britain needed allies against the Ottomans, and it made commitments to three different parties about the same lands. Historians still argue about how far they contradicted each other; the core facts are these.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Sharif Hussein and Henry McMahon?",
          md: md`**Sharif Hussein bin Ali** (about 1853 to 1931), of the Hashemite family, was the Ottoman-appointed Sharif (guardian) of Mecca. **Sir Henry McMahon** was Britain's High Commissioner in Egypt. **What was going on:** in 1915 Britain wanted an Arab uprising against the Ottomans. In ten letters exchanged between July 1915 and March 1916 (the **Hussein-McMahon correspondence**), McMahon promised British support for Arab independence in a large area, with reservations about certain districts west of Damascus, Homs, Hama and Aleppo, and about areas of French and British interest. **Why it matters:** in June 1916 Hussein launched the **Arab Revolt**, led in the field by his son **Faisal** with British support (including the officer T. E. Lawrence). Whether Palestine was included in the promise is one of the most argued questions in the region's history.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Sykes-Picot agreement?",
          md: md`In **May 1916**, two diplomats, **Mark Sykes** of Britain and **François Georges-Picot** of France, with Russian agreement, secretly drew up a plan to divide the Ottoman Arab lands after the war into zones of direct control and of influence: France would take the coastal Syria and Lebanon area and influence inland towards Mosul; Britain would take southern Mesopotamia (Baghdad and Basra) and influence across to Transjordan; Palestine would be under international administration. **The Bolsheviks published it** in late 1917 after taking power in Russia, which embarrassed Britain with its Arab allies. **Why it matters:** it shows the powers planning to share the region while promising Arab independence. But the final borders differed a lot from the 1916 lines.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Balfour Declaration?",
          md: md`**On 2 November 1917** the British Foreign Secretary, **Arthur Balfour**, wrote a short letter to Lord Rothschild, a leader of the British Jewish community, for the **Zionist** movement (the movement, founded in the 1890s, for a Jewish homeland in the land of Israel/Palestine). It said that Britain viewed "with favour the establishment in Palestine of a national home for the Jewish people", while "nothing shall be done which may prejudice the civil and religious rights of existing non-Jewish communities in Palestine". At the time Arabs were the large majority of Palestine's population. **Why it matters:** the declaration was written into Britain's League of Nations mandate for Palestine (1922). Israelis and many Jews see it as international recognition of a historic right; Palestinians and many Arabs see it as a colonial power promising a land that was not its to give. Both views are part of the history.`,
        },
        {
          kind: "md",
          md: md`### From promises to borders, 1918 to 1923

After the war, Faisal entered Damascus and in 1920 a Syrian congress proclaimed him king. The **San Remo conference** (April 1920) gave France the mandate for Syria and Lebanon, and Britain the mandates for Iraq and Palestine. French troops defeated Faisal's army at **Maysalun** in July 1920 and drove him out. That summer a large uprising against British rule in Iraq (the **1920 revolt**) was suppressed at great cost.

Britain then redesigned its approach at the **Cairo Conference** (March 1921), chaired by **Winston Churchill**, then Colonial Secretary: Faisal was made **king of Iraq** (1921), and his brother **Abdullah** was installed as ruler of **Transjordan**, separated from Palestine. In 1922 at **Uqair**, the British official **Sir Percy Cox** drew the borders between Najd (ruled by Ibn Saud), Iraq and Kuwait. In Anatolia, the Turkish national movement under **Mustafa Kemal** rejected the punitive Treaty of Sèvres (1920), defeated Greek forces, and won the **Treaty of Lausanne** (1923). Kemal proclaimed the **Republic of Turkey** on 29 October 1923 and the caliphate was abolished in March 1924. In the Hijaz, Hussein lost Mecca to **Ibn Saud** in 1924 to 1925; Ibn Saud later proclaimed the Kingdom of Saudi Arabia (1932).

So the Middle East's map was not drawn in one secret meeting. It came from many decisions between 1916 and 1926, shaped by local forces as much as by London and Paris.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Mustafa Kemal and Ibn Saud?",
          md: md`**Mustafa Kemal** (1881 to 1938), later surnamed **Atatürk** ("father of the Turks"), was an Ottoman officer who made his name defending Gallipoli in 1915. From 1919 he led the Turkish national movement against occupation and partition, founded the Republic in 1923 and remade Turkey as a secular nation state (new alphabet, civil law, the end of the caliphate). **Abdulaziz Ibn Saud** (about 1875 to 1953) recaptured Riyadh in 1902 from a base in exile in Kuwait, united most of central Arabia over three decades, took the Hijaz in 1924 to 1925 and proclaimed the **Kingdom of Saudi Arabia** in 1932. **Why they matter:** both built durable states out of the Ottoman collapse, by force and by negotiation with Britain, rather than having states handed to them.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Kuwait and Uqair: what to say carefully",
          md: md`It is widely written that at Uqair in 1922 Percy Cox awarded a large part of the territory Kuwait claimed to Najd, and that Kuwait was not represented by its ruler at the meeting. The size of the loss (often given as about two-thirds of the claimed territory) depends on which earlier boundary line you take as Kuwait's claim, which itself was disputed. Two neutral zones (Kuwait-Najd and Iraq-Najd) were also created. Before quoting a figure, check a specialist history of Kuwait's borders.`,
        },
        {
          kind: "matrix",
          title: "Myth versus history: 'Sykes-Picot drew the borders'",
          xAxis: ["Planned in 1916", "Actually happened by 1926"],
          yAxis: ["Drawn by outsiders", "Shaped by local forces"],
          cells: [
            { label: "Sykes-Picot zones", detail: "Secret British and French spheres; Palestine international; Mosul in the French zone" },
            { label: "Mandate borders", detail: "San Remo 1920, Cairo 1921, Uqair 1922: Mosul ended up in British Iraq; Palestine a British mandate" },
            { label: "Arab independence hopes", detail: "The Hussein-McMahon promise of an Arab state" },
            { label: "States built locally", detail: "Kemal's Turkey (by war); Ibn Saud's kingdom (by conquest); Faisal and Abdullah as Hashemite kings (by bargaining)" },
          ],
          caption: "Top-left: what the 1916 plan said. Top-right: what the powers actually imposed. Bottom row: Arab and Turkish actors, whose wins and losses changed the map.",
        },
        {
          kind: "question",
          question: {
            id: "pl13-l01-p1",
            type: "order",
            prompt: "Put these events in order, oldest first.",
            items: [
              "The Sykes-Picot agreement is drawn up",
              "The Balfour Declaration is issued",
              "The armistice ends the fighting in Europe",
              "The San Remo conference assigns the mandates",
              "Faisal becomes king of Iraq after the Cairo Conference",
              "Mustafa Kemal proclaims the Republic of Turkey",
            ],
            explanation: md`May 1916, November 1917, November 1918, April 1920, 1921, October 1923. Notice that the 1916 plan comes years before the borders that actually stuck.`,
            concepts: ["pl13.wartime-promises", "pl13.mandates"],
            difficulty: 2,
          },
        },
        {
          kind: "explain",
          prompt: "Why is 'Sykes-Picot drew the borders of the Middle East' only partly true?",
          answer: "Sykes-Picot was a 1916 plan for spheres of influence, and much of it was never carried out: Mosul went to British Iraq, not France, and Palestine became a British mandate, not an international zone. The borders that lasted came from later decisions at San Remo, Cairo, Uqair and Lausanne, and from local actors such as Kemal and Ibn Saud who won territory by force. The phrase is true as a symbol of outside powers deciding the region's fate, but false as a description of who drew which line.",
        },
        { kind: "xref", to: "pl07.unintended-consequences", note: "The Versailles and mandate settlements are classic cases of unanticipated consequences: peace terms that helped produce the next crises." },
      ],
    },
    {
      layer: "field",
      title: "Using the story well",
      blocks: [
        {
          kind: "md",
          md: md`### So what for today

- **Borders and identities:** Iraq, Syria, Lebanon, Jordan, Israel and Palestine, and the Gulf's frontiers all trace to 1916 to 1926. Kurds, promised a possible state at Sèvres (1920), got none at Lausanne (1923), which still matters in Turkey, Iraq, Syria and Iran.
- **Contested memory:** the Balfour Declaration and the mandate are remembered very differently by Israelis and Palestinians. You can state the text and both readings without choosing.
- **How wars start:** the July crisis is the classic case of commitments and timetables that make escalation automatic. Leaders ever since, including during the Cold War, have studied it to avoid the same trap.
- **Kuwait:** the 1899 agreement and British protection explain why Kuwait was not absorbed into the new Iraq, a fact that mattered again in 1961 and 1990.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common mistakes when telling this story",
          md: md`- **"Sykes-Picot drew all the borders."** It was a plan; the lasting lines came later (see the matrix above).
- **"The war started because of one assassination."** Sarajevo was the trigger; the alliances, war plans and nationalism were the fuel.
- **"Britain betrayed the Arabs" or "the Arabs were never promised anything."** Both are simplifications. The letters did promise support for independence, with reservations whose meaning is disputed.
- **"The Ottomans ended in 1918."** The sultanate was abolished in 1922, the Republic proclaimed in 1923 and the caliphate abolished in 1924.
- **Taking sides on Palestine while claiming to explain history.** Give the text, then the two main readings.`,
        },
        {
          kind: "scenario",
          scenario: "pl13-s1",
        },
        {
          kind: "question",
          question: {
            id: "pl13-l01-p2",
            type: "short",
            prompt: md`A younger colleague at the ministry asks: "Why are the borders of Iraq, Syria and Jordan so straight, and what does Kuwait have to do with it?" Write a 120 to 180 word answer you could give over coffee: accurate, neutral, with the right order of events.`,
            rubric: [
              "Starts from the Ottoman Empire's defeat in the First World War and its Arab provinces being taken over by Britain and France.",
              "Mentions Sykes-Picot (1916) as a plan, and the mandates (San Remo 1920) plus later meetings (Cairo 1921, Uqair 1922) as where lasting lines were set.",
              "Notes that straight lines often ran through thinly populated desert and were drawn by British officials with local rulers' input or pressure.",
              "Explains Kuwait's link: the 1899 agreement with Britain kept Kuwait separate from Iraq, and Uqair (1922) fixed its borders with Najd.",
              "Stays neutral and avoids slogans; uses dates as anchors, not a list.",
            ],
            modelAnswer: md`"They mostly come from the end of the First World War. The Ottomans had ruled the Arab lands for four centuries, joined Germany in 1914 and lost. Britain and France had secretly planned in 1916, in the Sykes-Picot agreement, to share the region, but the lines that stuck came later: the San Remo conference in 1920 made Iraq and Palestine British mandates and Syria and Lebanon French; the Cairo Conference in 1921 made Faisal king of Iraq and his brother Abdullah ruler of Transjordan. Straight lines across the desert were the easy way for officials to divide land where few people lived. Kuwait was different because Sheikh Mubarak had signed an agreement with Britain in 1899, so it stayed a separate state under British protection, and in 1922 at Uqair the British official Percy Cox fixed its borders with Ibn Saud's Najd, at a real cost to Kuwait's claims."`,
            explanation: md`A good answer uses the order Ottoman defeat, plan, mandates, local settlements, and places Kuwait's special status in the 1899 agreement.`,
            concepts: ["pl13.mandates", "pl13.wartime-promises", "pl13.four-empires"],
            difficulty: 2,
          },
        },
        { kind: "sources", refs: ["pl13-r1", "pl13-r2", "pl13-r3", "pl13-r4"] },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl13-s1",
      title: "The Sykes-Picot remark at the diwaniya",
      context: md`You are at a diwaniya. An older guest, respected and well read, says firmly: "Everything wrong in the Arab world started with Sykes-Picot. Two Europeans drew our borders with a ruler in one night." Others nod and look at you, because you have been reading history.`,
      start: "a",
      nodes: {
        a: {
          md: md`How do you respond first?`,
          choices: [
            { text: "Agree warmly and add that the plan was secret until the Bolsheviks published it in 1917.", next: "b", score: 7, feedback: "Good start: you build on what is true and add a real detail. You have earned the right to add nuance." },
            { text: "Say flatly that this is a myth and that Sykes-Picot was never implemented.", next: "c", score: 2, feedback: "Too blunt, and also overstated: parts of the spirit of the plan (a British south, a French north-west) did happen. Contradicting an elder in public rarely persuades." },
            { text: "Stay quiet to avoid an argument.", score: 3, feedback: "Polite, but you lose a chance to share something accurate and interesting. A gentle addition is usually welcome." },
          ],
        },
        b: {
          md: md`The guest is pleased. Someone younger asks: "So the borders today are exactly the Sykes-Picot lines?"`,
          choices: [
            { text: "Explain that the lasting borders came later: San Remo in 1920, Cairo in 1921 and Uqair in 1922, and that Mosul, for example, ended up in British Iraq rather than the French zone.", score: 10, feedback: "Excellent: precise, respectful, and it adds the real mechanism without dismissing the guest's main point about outside powers." },
            { text: "Say yes, more or less exactly.", score: 2, feedback: "Inaccurate: the final borders differed in important ways from the 1916 plan." },
            { text: "Say nobody really knows.", score: 3, feedback: "Historians do know a lot here. Vagueness wastes the moment." },
          ],
        },
        c: {
          md: md`The guest frowns: "Are you saying the Europeans did not divide our lands?"`,
          choices: [
            { text: "Soften: they did divide them, through the mandates after 1920; Sykes-Picot was the first plan, and the lasting lines came at San Remo, Cairo and Uqair.", score: 8, feedback: "A good recovery: you agree on the substance and correct only the detail." },
            { text: "Insist that the Arabs drew their own borders.", score: 1, feedback: "False, and it turns a conversation into a quarrel." },
          ],
        },
      },
      concepts: ["pl13.mandates", "pl13.wartime-promises"],
    },
  ],
  quiz: [
    {
      id: "pl13-l01-q1",
      type: "mcq",
      prompt: "Which four empires collapsed as a result of the First World War?",
      options: [
        "British, French, German and Ottoman",
        "German, Austro-Hungarian, Russian and Ottoman",
        "Russian, Persian, Ottoman and Japanese",
        "Austro-Hungarian, Italian, Ottoman and Chinese",
      ],
      answer: 1,
      explanation: md`Germany, Austria-Hungary, Russia and the Ottoman Empire all lost their monarchies and much territory between 1917 and 1923. Britain and France won and expanded their empires through the mandates.`,
      concepts: ["pl13.four-empires"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl13-l01-q2",
      type: "order",
      prompt: "Order the steps of the July crisis of 1914.",
      items: [
        "Franz Ferdinand is assassinated in Sarajevo",
        "Austria-Hungary sends Serbia an ultimatum and then declares war",
        "Russia mobilises in support of Serbia",
        "Germany declares war on Russia and France and invades Belgium",
        "Britain enters the war",
      ],
      explanation: md`Assassination (28 June), ultimatum and war on Serbia (late July), Russian mobilisation, German declarations and the invasion of Belgium (early August), Britain on 4 August.`,
      concepts: ["pl13.july-crisis"],
      difficulty: 2,
    },
    {
      id: "pl13-l01-q3",
      type: "mcq",
      prompt: "Why did Germany invade Belgium in 1914?",
      options: [
        "Belgium had attacked Germany first",
        "Its war plan aimed to defeat France quickly by going around French defences, before turning on Russia",
        "To seize the Belgian Congo",
        "Because Britain had asked it to",
      ],
      answer: 1,
      explanation: md`The Schlieffen Plan assumed a two-front war and sought a fast victory in the west through neutral Belgium. The violation of Belgian neutrality brought Britain into the war.`,
      concepts: ["pl13.july-crisis"],
      difficulty: 1,
    },
    {
      id: "pl13-l01-q4",
      type: "multi",
      prompt: "Which statements about the post-war Middle East are accurate? (Select all that apply.)",
      options: [
        "The San Remo conference (1920) assigned Syria and Lebanon to France, and Iraq and Palestine to Britain.",
        "The final borders followed the Sykes-Picot lines exactly.",
        "Faisal, son of Sharif Hussein, became king of Iraq in 1921.",
        "Mustafa Kemal's victories led to the Treaty of Lausanne (1923), replacing the harsher Treaty of Sèvres.",
        "The Balfour Declaration was issued after the war ended, in 1920.",
      ],
      answer: [0, 2, 3],
      explanation: md`The mandates and Faisal's kingship are correct, as is Lausanne replacing Sèvres. The borders differed from Sykes-Picot (Mosul, Palestine), and the Balfour Declaration dates from November 1917, during the war.`,
      concepts: ["pl13.mandates", "pl13.wartime-promises"],
      difficulty: 2,
    },
    {
      id: "pl13-l01-q5",
      type: "mcq",
      prompt: "What did the Balfour Declaration (1917) state?",
      options: [
        "That Palestine would become an independent Arab state",
        "That Britain viewed with favour a national home for the Jewish people in Palestine, without prejudice to the civil and religious rights of existing non-Jewish communities",
        "That Palestine would be divided into two states",
        "That France would govern Palestine",
      ],
      answer: 1,
      explanation: md`The declaration's two clauses, support for a Jewish national home and protection of the rights of non-Jewish communities, are both in the text. How they could be reconciled is at the heart of the later conflict.`,
      concepts: ["pl13.wartime-promises"],
      difficulty: 1,
    },
    {
      id: "pl13-l01-q6",
      type: "decision",
      prompt: md`Counterfactual: historians ask what might have changed if Sheikh Mubarak had not signed the 1899 agreement with Britain. Which answer is the most defensible?`,
      options: [
        { text: "Kuwait would certainly be part of Iraq today.", score: 0.3, feedback: "Too certain. Counterfactuals deal in likelihoods; many other forces were at work." },
        { text: "Kuwait would have been more exposed to Ottoman and then post-war claims, and more likely to be drawn into the new Iraq; British protection was a key reason it stayed separate.", score: 1, feedback: "Good: it names the mechanism (protection against absorption) and stays probabilistic." },
        { text: "Nothing would have changed; the agreement was a formality.", score: 0, feedback: "The agreement had real effects: it brought British protection and recognition in 1914 and shaped Kuwait's status afterwards." },
      ],
      explanation: md`Good counterfactual reasoning names a mechanism and says "more likely", not "certainly".`,
      concepts: ["pl13.mandates", "pl13.four-empires"],
      difficulty: 3,
    },
  ],
  flashcards: [
    { id: "pl13-l01-f1", front: "Trigger of the First World War (who, where, when)", back: "Archduke Franz Ferdinand, heir to Austria-Hungary, was assassinated in Sarajevo on 28 June 1914.", concepts: ["pl13.july-crisis"] },
    { id: "pl13-l01-f2", front: "Why did a Balkan murder become a world war in 1914? (the mechanism)", back: "Alliance commitments and rigid mobilisation plans linked a local crisis to every great power.", concepts: ["pl13.july-crisis"] },
    { id: "pl13-l01-f3", front: "What brought Britain into the First World War in August 1914?", back: "Germany's invasion of neutral Belgium, part of its plan to defeat France first.", concepts: ["pl13.july-crisis"] },
    { id: "pl13-l01-f4", front: "Which four empires did the First World War destroy?", back: "German, Austro-Hungarian, Russian and Ottoman.", concepts: ["pl13.four-empires"] },
    { id: "pl13-l01-f5", front: "Sykes-Picot (1916): what was it?", back: "A secret British and French plan to divide the Ottoman Arab lands into zones of control and influence.", concepts: ["pl13.wartime-promises"] },
    { id: "pl13-l01-f6", front: "Why is 'Sykes-Picot drew the borders' misleading?", back: "It was a 1916 plan; the borders that lasted were set later at San Remo (1920), Cairo (1921), Uqair (1922) and Lausanne (1923).", concepts: ["pl13.mandates"] },
    { id: "pl13-l01-f7", front: "What did McMahon promise Sharif Hussein (1915 to 1916)?", back: "British support for Arab independence after an uprising against the Ottomans, with disputed reservations on some areas.", concepts: ["pl13.wartime-promises"] },
    { id: "pl13-l01-f8", front: "Balfour Declaration: date and core promise", back: "2 November 1917: British support for a Jewish national home in Palestine, without prejudice to non-Jewish communities' rights.", concepts: ["pl13.wartime-promises"] },
    { id: "pl13-l01-f9", front: "What was a League of Nations mandate?", back: "A former enemy territory placed under a victor's administration, officially until it could 'stand alone'.", concepts: ["pl13.mandates"] },
    { id: "pl13-l01-f10", front: "Which came first: the Republic of Turkey or the abolition of the caliphate?", back: "The Republic (October 1923); the caliphate was abolished in March 1924.", concepts: ["pl13.four-empires"] },
    { id: "pl13-l01-f11", front: "Why did Kuwait not become part of the new Iraq after 1918?", back: "Its 1899 agreement with Britain had placed it under British protection, separate from Ottoman Basra.", concepts: ["pl13.mandates"] },
    { id: "pl13-l01-f12", front: "At the ministry: what lesson does the July crisis of 1914 teach about commitments?", back: "Pre-agreed commitments and rigid plans can turn a small incident into an automatic escalation; keep options and pauses in the process.", concepts: ["pl13.july-crisis"] },
  ],
};

export default lesson;
