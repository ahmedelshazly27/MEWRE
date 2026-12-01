import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl04-l02",
  title: "Time at work: Parkinson, Hofstadter and the planning fallacy",
  summary:
    "Why work fills the time you give it (Parkinson's law), why everything takes longer than planned even when you allow for it (Hofstadter's law, the planning fallacy), the one cure with evidence behind it (reference-class forecasting), and what unfinished tasks do to your mind (the Zeigarnik effect, with its replication problems).",
  minutes: 50,
  takeaway:
    "Work fills the time you give it and your own plans are always too hopeful, so take dates from how long similar past work actually took, and set milestones so the margin is not wasted.",
  apply:
    "Before you next give anyone a date this week, find how long at least three similar past tasks actually took, give an expected and a committed date from that, and note afterwards how the conversation went.",
  objectives: [
    "You can state Parkinson's law and Hofstadter's law with their exact origins and say what kind of claim each is.",
    "You can explain the planning fallacy, its mechanism (the inside view) and the evidence for it.",
    "You can adjust an estimate with a reference class and give a director an honest date.",
    "You can describe the Zeigarnik effect, why its memory claim is shaky, and what does reliably help with open loops.",
  ],
  concepts: [
    { id: "pl04.parkinson-law", name: "Parkinson's law", description: "C. Northcote Parkinson (The Economist, 1955): work expands so as to fill the time available for its completion; originally a satire on the growth of bureaucracy.", competency: "pl-psychology", related: ["pl04.planning-fallacy"] },
    { id: "pl04.hofstadter-law", name: "Hofstadter's law", description: "Douglas Hofstadter (Gödel, Escher, Bach, 1979): it always takes longer than you expect, even when you take into account Hofstadter's law.", competency: "pl-psychology", related: ["pl04.planning-fallacy"] },
    { id: "pl04.planning-fallacy", name: "Planning fallacy", description: "Kahneman and Tversky (1979): people underestimate the time, cost and risk of their own plans, even knowing that similar past tasks overran, because they build the forecast from the inside view of the specific plan.", competency: "pl-psychology", related: ["pl04.reference-class", "pl04.hofstadter-law"] },
    { id: "pl04.reference-class", name: "Reference-class forecasting", description: "The outside view: estimate from the actual outcomes of a class of similar past projects, then adjust for specifics; the main evidence-based remedy for the planning fallacy (Kahneman and Lovallo; Flyvbjerg).", competency: "pl-psychology", related: ["pl04.planning-fallacy"] },
    { id: "pl04.zeigarnik", name: "Zeigarnik effect", description: "Bluma Zeigarnik (1927): interrupted tasks were recalled better than completed ones; the memory effect has replicated inconsistently, while the urge to resume unfinished tasks (Ovsiankina effect) is more robust.", competency: "pl-psychology" },
  ],
  sections: [
    {
      layer: "theory",
      title: "Four laws about work and time",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`At the ministry you will be asked "when?" every week: when the specification will be ready, when the evaluation will finish, when the plant will connect. Every one of those answers is exposed to the planning fallacy, and every deadline you set yourself is exposed to Parkinson's law. These ideas also make good conversation because everyone recognises them; the edge you will have is knowing where they come from and which ones have real evidence.`,
        },
        {
          kind: "timeline",
          title: "Work and time: where the ideas come from",
          events: [
            { year: 1927, label: "Zeigarnik's interrupted tasks", detail: "Berlin, in Kurt Lewin's group." },
            { year: 1955, label: "Parkinson's essay in The Economist", detail: "A satire on growing bureaucracy." },
            { year: 1979, label: "Hofstadter's law; planning fallacy named", detail: "*Gödel, Escher, Bach*; Kahneman and Tversky's corrective procedure." },
            { year: 1993, label: "Inside view versus outside view", detail: "Kahneman and Lovallo." },
            { year: 1994, label: "The thesis study", detail: "Buehler, Griffin and Ross: 34 days predicted, about 56 taken." },
            { year: 2002, label: "Deadlines experiment; Kahneman's Nobel", detail: "Ariely and Wertenbroch; Kahneman wins the economics Nobel." },
            { year: 2023, label: "How Big Things Get Done", detail: "Flyvbjerg's database of about 16,000 projects." },
          ],
          caption: "A satire, a joke and a lab finding that turned out to describe the same problem.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was C. Northcote Parkinson, and what was the Admiralty?",
          md: md`**Cyril Northcote Parkinson** (1909 to 1993) was a British historian of the Royal Navy who, in the 1950s, was a professor of history at the University of Malaya in Singapore. In 1955 Britain was ten years past the Second World War, financially exhausted and losing its empire: India had become independent in 1947, and other colonies were following. Yet government departments kept growing. The **Admiralty** was the department in London that ran the Royal Navy, once the largest navy in the world. Parkinson's joke was that it kept adding officials while its fleet shrank. *The Economist*, where the essay appeared, is a London weekly news magazine founded in 1843. Knowing this explains the tone: the law began as wit about a declining empire's bureaucracy, not as research on time management.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: Parkinson's law

| | |
|---|---|
| **Statement to memorise** | "Work expands so as to fill the time available for its completion." |
| **Origin** | **C. Northcote Parkinson**, a British naval historian, in an anonymous satirical essay in *The Economist* on **19 November 1955**, expanded into the book *Parkinson's Law* (1957). His target was bureaucracy: he argued that the number of officials grows regardless of the work to be done, driven by two forces: "an official wants to multiply subordinates, not rivals" and "officials make work for each other". His example was the British Admiralty, whose staff grew while the fleet shrank. |
| **Why it holds** | With a distant deadline, effort is spread thin, low-value tasks expand to fill the gap (more polishing, more meetings, more reviewers), and the real work starts late. Eliyahu Goldratt later called the late start the **student syndrome** (*Critical Chain*, 1997). |
| **Evidence strength** | **The original is satire, not a study**, though Parkinson presented figures with mock precision. The **mechanism** has decent support: in Ariely and Wertenbroch's 2002 experiments, students given evenly spaced external deadlines did better work than those who set their own deadlines, who did better than those with one final deadline. |
| **Limits** | Some work genuinely needs its time (approvals, curing concrete, a site survey in the right season). Tight deadlines on creative or safety-critical work can cut quality. The law describes a tendency, not a measure. |
| **Example** | A report given two weeks takes two weeks; the same report "needed for the minister tomorrow" is done by tonight, and the extra eleven days mostly went on formatting and circulation. |
| **Say it well** | "Parkinson's law is going to get us here: if we give this a month, it will take a month. Can we set a draft date in ten days?" |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Goldratt, Ariely and Wertenbroch?",
          md: md`**Eliyahu Goldratt** (1947 to 2011) was an Israeli physicist who became a management thinker; his business novel *The Goal* (1984) about running a factory sold millions of copies, and *Critical Chain* (1997) applied the same thinking to projects. **Dan Ariely**, an Israeli-American behavioural economist at Duke University in the United States, and **Klaus Wertenbroch**, a marketing professor at INSEAD business school in France, ran the 2002 deadlines experiment with students. Behavioural economics, the field they belong to, grew from the 1980s onwards by testing how real people depart from the perfectly rational person of textbook economics. One caution: some of Ariely's other work has faced serious data-integrity questions (a 2012 paper on honesty was retracted in 2021), so check any single study before leaning on it.`,
        },
        {
          kind: "explain",
          prompt: "Why does a distant deadline make work expand, and why do several spaced deadlines help more than one final one?",
          answer: "With a far-off date there is no pressure today, so the real work starts late (the student syndrome) and the slack fills with polishing, meetings and extra reviewers. Each spaced deadline creates near-term pressure, so work starts sooner and the time cannot drift into low-value tasks. That is what Ariely and Wertenbroch found: evenly spaced external deadlines produced better work than one deadline at the end.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Douglas Hofstadter, and what is Gödel, Escher, Bach?",
          md: md`**Douglas Hofstadter** (born 1945) is an American cognitive scientist, the son of a Nobel prize-winning physicist. In 1979, when computers filled rooms and personal computers were a hobby, he published *Gödel, Escher, Bach*, a long, playful book about how minds and machines might think, which won the Pulitzer Prize in 1980. The title joins three figures: **Kurt Gödel**, an Austrian logician who proved in 1931 that mathematics contains true statements it cannot prove; **M. C. Escher**, a Dutch artist famous for impossible staircases and hands drawing each other; and **J. S. Bach**, the German composer. All three share **self-reference**, things that refer to themselves, which is the joke inside Hofstadter's law. The chess forecasts he mocked were finally met in 1997, when IBM's computer Deep Blue beat the world champion Garry Kasparov.`,
        },
        {
          kind: "md",
          md: md`### Idea 2: Hofstadter's law

| | |
|---|---|
| **Statement to memorise** | "It always takes longer than you expect, even when you take into account Hofstadter's Law." |
| **Origin** | **Douglas Hofstadter**, *Gödel, Escher, Bach* (1979), in a passage about computer chess, where forecasts that a machine would soon beat the world champion kept being pushed back. |
| **Why it holds** | It is a joke built on **self-reference** (a recurring theme of his book): knowing you underestimate does not cure underestimation, because you add a buffer from the same optimistic inside view. |
| **Evidence strength** | **Not an empirical law**, but it describes exactly what the planning fallacy research found: people who are reminded of past overruns still underestimate. |
| **Limits** | Taken literally, it implies no estimate can ever be right, which is false: estimates made from the outside view (Idea 4) are often well calibrated. |
| **Example** | You plan three months for the specification, add a month "for safety", and it takes five. |
| **Say it well** | "Hofstadter's law applies: I have already added a buffer, and I still expect it to slip, so let's check how long the last three actually took." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Kahneman and Tversky?",
          md: md`**Daniel Kahneman** (1934 to 2024) and **Amos Tversky** (1937 to 1996) were Israeli psychologists who worked together at the Hebrew University of Jerusalem from the late 1960s. Israel was then a young state (founded in 1948), with a small academic world where both men had also served in the army. Their partnership produced the study of **cognitive biases**: predictable ways in which human judgement departs from logic and probability. In the 1970s Kahneman led a team writing a high-school course on judgement and decision-making for Israel's Ministry of Education, the project behind the planning fallacy story (Seymour Fox, the team's curriculum expert, was a leading Israeli scholar of education). Both later moved to North American universities. Tversky died in 1996; in 2002 Kahneman received the Nobel prize in economics for their shared work, and his book *Thinking, Fast and Slow* (2011) made it famous worldwide. You will meet them again across the Polymath track.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who are Buehler, Griffin, Ross, Lovallo and Flyvbjerg?",
          md: md`**Roger Buehler, Dale Griffin and Michael Ross** were psychologists working in Canada who in 1994 asked university students to predict when they would finish their final-year thesis, then checked. **Dan Lovallo**, a business-school researcher, wrote with Kahneman in 1993 about the inside and outside view in company decisions. **Bent Flyvbjerg** is a Danish planning scholar, long at the University of Oxford, who has built the largest database of big projects (rail lines, bridges, dams, IT systems, Olympic Games) comparing promised with actual cost and time. Governments have used his method: the UK Treasury, Britain's finance ministry, adopted reference-class checks for large public projects. He is the bridge between the laboratory finding and the world you work in.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: the planning fallacy

| | |
|---|---|
| **Statement to memorise** | "We underestimate how long our own plans will take, even when we know similar past tasks overran." |
| **Origin** | **Daniel Kahneman and Amos Tversky** named it in 1979 ("Intuitive prediction: biases and corrective procedures"). Kahneman tells the founding story in *Thinking, Fast and Slow* (2011): his team writing a school curriculum in Israel estimated about two years; when asked, the curriculum expert on the team, Seymour Fox, admitted that comparable teams had taken seven to ten years and about 40 % never finished. The project took eight years. |
| **Why it holds** | The **inside view**: we forecast by imagining the steps of this specific plan going roughly as intended, and neglect the **distribution** of outcomes for similar tasks (base rates, from pl02 and pl03). Interruptions, rework and approvals are not in the imagined story. Optimism and the wish to please the person asking add to it. |
| **Evidence strength** | **Solid.** In Buehler, Griffin and Ross (1994), students predicted they would finish their honours thesis in about 34 days on average; the average was about 56 days, roughly 64 % longer, and only about a third finished by their own predicted date. Observers predicting for other people were less optimistic. At project scale, Bent Flyvbjerg's database of thousands of projects finds that only a small minority are delivered on budget and on time. |
| **Limits** | Mostly about **one's own** plans; it is weaker when forecasting for others. Very short, familiar tasks are sometimes overestimated. Overruns in big projects also come from strategic misrepresentation (deliberately low estimates to win approval), which is not a bias but an incentive. |
| **Example** | A family wedding: the guest list, hall and catering were "all sorted three months ahead", and the final week was still chaos. |
| **Say it well** | "This is the planning fallacy: our plan assumes everything goes right. What did the last similar tender actually take?" |

### Idea 4: reference-class forecasting (the outside view)

| | |
|---|---|
| **Statement to memorise** | "Do not ask how long this plan will take; ask how long projects like this have actually taken." |
| **Origin** | Kahneman and Tversky's corrective procedure (1979); Kahneman and Lovallo (1993) contrasted the **inside view** and **outside view**; **Bent Flyvbjerg** turned it into a practical method for infrastructure in the 2000s (the UK Treasury and others adopted versions for large projects). |
| **Why it holds** | The distribution of past outcomes already contains every delay you cannot imagine in advance. Starting from it and adjusting for specifics is less biased than building up from the steps. |
| **Evidence strength** | **Good.** It is one of the few debiasing methods with field use and favourable results in large-project forecasting, though the quality depends on choosing a genuinely similar reference class. |
| **Limits** | Needs a reference class of honest past data, which many organisations do not keep. A truly novel project has no good class (use the nearest one and widen the range). |
| **Example** | Before promising the evaluation date, you check how long the last five tender evaluations in your department took from bid opening to recommendation. |
| **Say it well** | "My own plan says six months, but similar studies have taken nine to twelve, so I would commit to twelve and aim for nine." |`,
        },
        { kind: "equation", formula: "pl04-reference-class" },
        {
          kind: "explain",
          prompt: "Why are people less optimistic when they forecast how long someone else's project will take than when they forecast their own?",
          answer: "For your own plan you take the inside view: you picture the specific steps going as intended, and your hopes and your wish to please the person asking colour the picture. For someone else's project you do not know the steps in detail, so you fall back on what usually happens to projects like it, which is the outside view and already contains the delays. That is why Buehler and colleagues found observers less optimistic, and why reference-class forecasting deliberately makes you look at your own project as an outsider would.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Zeigarnik and Lewin, and what was Berlin like in the 1920s?",
          md: md`**Bluma Zeigarnik** was a young researcher from Lithuania, then part of the Russian Empire, who came to Berlin to study psychology after the First World War. Her supervisor, **Kurt Lewin** (1890 to 1947), was a German-Jewish psychologist at the University of Berlin's Psychological Institute, a centre of **Gestalt psychology**, which studied how the mind organises experience into wholes and tensions. Berlin in the 1920s, the capital of the Weimar Republic, was poor and politically unstable but one of the world's great centres of science and culture. That world ended in 1933 when the Nazis took power: Lewin, being Jewish, emigrated to the United States, where he became a founder of social psychology. Zeigarnik returned to Moscow and had a long career in Soviet clinical psychology. **Maria Ovsiankina**, another Russian-born student of Lewin, later also moved to the United States.`,
        },
        {
          kind: "md",
          md: md`### Idea 5: the Zeigarnik effect (handle with care)

| | |
|---|---|
| **Statement to memorise** | "Unfinished tasks stay on your mind; but the famous memory effect is shaky, and the reliable part is the urge to go back and finish." |
| **Origin** | **Bluma Zeigarnik**, working in **Kurt Lewin**'s group in Berlin, published in 1927 (*Psychologische Forschung*). Participants did a series of small tasks; some were interrupted. They later recalled the interrupted ones more often (her reported ratio was close to 2 to 1). The story usually told is that Lewin noticed a waiter who remembered unpaid orders exactly and forgot them once paid; treat that as a classroom anecdote. **Maria Ovsiankina** (1928), in the same group, showed that people tend to **resume** interrupted tasks spontaneously (the **Ovsiankina effect**). |
| **Why it holds** | Lewin's idea: an intention creates a "tension" that persists until the goal is reached; that tension keeps the task active in mind. |
| **Evidence strength** | **Contested.** Replications of the memory advantage have been inconsistent since the 1930s and it depends on conditions (how the interruption is framed, motivation). The resumption tendency is more robust. A related, better-supported finding: Masicampo and Baumeister (2011) found that making a **specific plan** for an unfinished goal reduced its intrusive thoughts. |
| **Limits** | Not a reliable memory trick ("leave things unfinished to remember them") and not a licence to keep many loops open. |
| **Example** | The half-written email to the contractor that you keep thinking about in the evening until you write down "send it at 8:00 tomorrow with the revised dates". |
| **Say it well** | "Unfinished things nag at you; there is an old idea called the Zeigarnik effect. I find writing down the next step is enough to switch it off." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Figures and claims to check before quoting",
          md: md`- **Parkinson's Admiralty figures:** commonly quoted from the essay as capital ships falling from 62 (1914) to 20 (1928) while Admiralty officials rose from about 2,000 to about 3,569 (about 78 %). Check the 1955 essay before quoting the numbers.
- **Zeigarnik replications:** a 2025 meta-analysis (Ghibellini and Meier, in *Humanities and Social Sciences Communications*) is reported to find no general memory advantage for unfinished tasks but support for the resumption tendency. Check the paper before citing it.
- **Flyvbjerg's statistics:** in *How Big Things Get Done* (with Dan Gardner, 2023) he reports, from about 16,000 projects, that about 8.5 % hit both budget and schedule and about 0.5 % hit budget, schedule and benefits. Check the book before quoting.`,
        },
        { kind: "sources", refs: ["pl04-r5", "pl04-r6", "pl04-r7"] },
      ],
    },
    {
      layer: "applied",
      title: "Turning a hopeful date into an honest one",
      blocks: [
        {
          kind: "chart",
          chart: "bar",
          title: "Illustrative reference class: eight similar studies, actual versus planned duration",
          xKey: "study",
          xLabel: "Past study",
          yLabel: "Actual / planned (ratio)",
          series: [{ key: "ratio", label: "Actual duration divided by planned" }],
          data: [
            { study: "A", ratio: 1.2 },
            { study: "B", ratio: 1.3 },
            { study: "C", ratio: 1.5 },
            { study: "D", ratio: 1.5 },
            { study: "E", ratio: 1.6 },
            { study: "F", ratio: 1.8 },
            { study: "G", ratio: 2.0 },
            { study: "H", ratio: 2.4 },
          ],
          caption: "Illustrative numbers, not ministry data. Not one of the eight finished on time; the median ratio is 1.55 and seven of eight finished within 2.0 times plan.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Giving a director a date for a feasibility study",
          given: md`Illustrative. Your step-by-step plan (inside view) for a feasibility study and its internal approvals is **6 months**. Your department's last eight similar studies (chart above) ran 1.2, 1.3, 1.5, 1.5, 1.6, 1.8, 2.0 and 2.4 times their plans.`,
          steps: [
            { md: md`**Median ratio:** with eight sorted values the median is the average of the 4th and 5th, $(1.5 + 1.6)/2 = 1.55$.` },
            { md: md`**Expected duration:** $T_{adj} = 6 \times 1.55 = 9.3$ months.` },
            { md: md`**Commitment level:** seven of eight finished within 2.0 times plan, so use $r = 2.0$ for a date you can keep about 80 to 90 % of the time: $6\times2.0 = 12$ months.` },
            { md: md`**Adjust for specifics, modestly:** if this study reuses last year's site data, you might shade the expected figure down a little; do not shade it back to 6. That is how the inside view sneaks back in (Hofstadter's law).` },
            { md: md`**Guard against Parkinson:** a 12-month commitment invites 12 months of work. Set internal milestones on the 9-month track: data collected by month 3, draft by month 6, approvals by month 9.` },
          ],
          result: md`Tell the director: "Our plan says six months, but similar studies have taken about nine, and some up to twelve. I would commit to twelve, and our internal milestones aim for nine." Honest outside, ambitious inside: the outside view protects your credibility, the milestones protect against Parkinson's law.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: a technical specification",
          given: md`Illustrative. Your inside-view estimate for drafting and clearing a technical specification is **4 months**. Past specifications ran a median of **1.4** times plan, and 80 % finished within **1.8** times plan.`,
          steps: [
            { md: md`Expected: $T_{adj} = 4\times1.4$.` },
            { md: md`$= 5.6$ months.`, hidden: true, check: { prompt: "Expected duration (months)", answer: 5.6, unit: "months", tolerance: { abs: 0.05 } } },
            { md: md`Commitment at the 80th percentile: $4\times1.8$.` },
            { md: md`$= 7.2$ months.`, hidden: true, check: { prompt: "Committed duration (months)", answer: 7.2, unit: "months", tolerance: { abs: 0.05 } } },
          ],
          result: md`Promise about 7 months, plan to about 5.6 with dated milestones. If anyone pushes for 4, show them the reference class rather than arguing about your plan.`,
        },
        {
          kind: "flow",
          title: "Reference-class forecasting in five steps",
          steps: [
            { label: "Name the class", detail: "Which past projects are genuinely similar?" },
            { label: "Get the outcomes", detail: "Actual versus planned for each" },
            { label: "Read the distribution", detail: "Median ratio and a high percentile" },
            { label: "Adjust a little", detail: "Only for real, specific differences" },
            { label: "Commit and stage", detail: "Promise the high percentile; set milestones on the median" },
          ],
          caption: "Kahneman and Tversky's corrective procedure, as Flyvbjerg applies it to projects.",
        },
      ],
    },
    {
      layer: "field",
      title: "Deadlines, dates and open loops at work",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Answering "when?" on the spot.** The first number you say becomes the commitment. Say "let me check how long the last ones took and come back today."
- **Padding from the inside view.** Adding 20 % to an optimistic plan is still an optimistic plan (Hofstadter's law). Start from the outside view instead.
- **One big deadline.** A single distant date invites Parkinson's law and the student syndrome. Split it into dated, checkable milestones.
- **Quoting Parkinson as science.** It is a brilliant satire with a real mechanism behind it; say it that way.
- **Using Zeigarnik as a productivity "hack".** The memory claim is shaky. What helps reliably is writing down the next concrete action for each open task.`,
        },
        {
          kind: "checklist",
          title: "Before you give a date",
          items: [
            "I know how long at least three similar past tasks actually took.",
            "I give two numbers when appropriate: an expected date and a committed date.",
            "My committed date is from the reference class, not my plan plus a buffer.",
            "I have set intermediate milestones so the extra time does not fill with low-value work.",
            "Every open task I am carrying has a written next action and a date.",
          ],
        },
        { kind: "scenario", scenario: "pl04-s1" },
        {
          kind: "question",
          question: {
            id: "pl04-l02-p1",
            type: "short",
            prompt: md`Your director asks in a meeting: "When will the tender documents for the new solar project be ready?" Your own plan says 3 months. You know (illustrative) that the last four comparable packages took 4, 5, 5 and 7 months. Write what you would say in the meeting (3 to 6 sentences), then list the three internal milestones you would set.`,
            rubric: [
              "Does not simply give the inside-view 3 months; uses the past packages as the basis (outside view).",
              "Gives an expected figure (about 5 months, the median of 4, 5, 5, 7) and a committed date with margin (about 6 to 7 months), or an equivalent honest range.",
              "Explains briefly and confidently why, without blaming others or sounding defensive.",
              "Sets three dated internal milestones that keep the work on the faster track (guarding against Parkinson's law).",
              "Offers what would make it faster (for example a decision or input needed from the director) and a follow-up.",
              "Respectful, concise register suited to a director in a meeting.",
            ],
            modelAnswer: md`**In the meeting:** "My own plan says three months, but I checked the last four packages like this: they took four, five, five and seven months. So I would expect about five months, and I would commit to six and a half. We will work to the five-month track, and I will report against milestones every two weeks. If we can get the grid connection requirements confirmed early, that is the item most likely to shorten it."

**Internal milestones (on the five-month track):**
1. End of month 1: scope, technical requirements and evaluation criteria agreed internally.
2. End of month 3: full draft of the technical specification and contract conditions out for review.
3. End of month 5: comments closed and package submitted for approval.`,
            explanation: md`The model answer uses the reference class (median 5, worst 7), separates the expected and committed dates, protects against Parkinson's law with milestones, and gives the director a lever.`,
            concepts: ["pl04.reference-class", "pl04.planning-fallacy", "pl04.parkinson-law"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a colleague why adding a 20 % buffer to your plan does not cure the planning fallacy, and what does.",
          keyPoints: [
            "The planning fallacy comes from the inside view: imagining this plan's steps going as intended.",
            "A buffer chosen from the same inside view is still optimistic (Hofstadter's law).",
            "The cure is the outside view: start from how long similar past projects actually took.",
            "Use the median for expectations and a high percentile for commitments.",
            "Then set milestones so the extra time is not filled with low-value work (Parkinson's law).",
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: "pl04-l02-q1",
      type: "mcq",
      prompt: "Where did Parkinson's law first appear, and what was it originally about?",
      options: [
        "A 1955 satirical essay in The Economist about the growth of bureaucracy",
        "A 1979 book about computer chess",
        "A 1927 psychology experiment on interrupted tasks",
        "A 1994 study of students' thesis deadlines",
      ],
      answer: 0,
      explanation: md`C. Northcote Parkinson, *The Economist*, 19 November 1955: a satire on officials multiplying regardless of the work, with the Admiralty as his example. The book followed in 1957.`,
      concepts: ["pl04.parkinson-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl04-l02-q2",
      type: "numeric",
      prompt: md`Your plan for a task is 10 weeks. Similar past tasks took a median of 1.3 times their plans and 80 % finished within 1.6 times. What duration should you **commit** to, in weeks?`,
      answer: 16,
      tolerance: { abs: 0.1 },
      unit: "weeks",
      explanation: md`Commit at the high percentile: $10\times1.6 = 16$ weeks. Expect $10\times1.3 = 13$ weeks, and set milestones on the 13-week track.`,
      concepts: ["pl04.reference-class"],
      difficulty: 1,
    },
    {
      id: "pl04-l02-q3",
      type: "mcq",
      prompt: "In Buehler, Griffin and Ross (1994), students predicted finishing their thesis in about 34 days. Roughly how long did they actually take on average?",
      options: ["About 30 days", "About 40 days", "About 56 days", "About 100 days"],
      answer: 2,
      explanation: md`About 56 days, roughly 64 % longer than predicted, and only about a third finished by their own predicted date.`,
      concepts: ["pl04.planning-fallacy"],
      difficulty: 1,
    },
    {
      id: "pl04-l02-q4",
      type: "multi",
      prompt: "Which measures have evidence or a clear mechanism behind them for beating Parkinson's law and the planning fallacy? (Select all that apply.)",
      options: [
        "Evenly spaced external deadlines rather than one final deadline",
        "Starting the estimate from how long similar past projects took",
        "Adding a 20 % buffer to your own detailed plan",
        "Writing down the next concrete action for each unfinished task",
        "Giving a team as much time as possible so they never feel rushed",
      ],
      answer: [0, 1, 3],
      explanation: md`Spaced deadlines (Ariely and Wertenbroch, 2002) and the outside view address the two problems directly; specific plans reduce intrusive thoughts about open goals (Masicampo and Baumeister, 2011). An inside-view buffer stays optimistic, and maximum time invites Parkinson's law.`,
      concepts: ["pl04.parkinson-law", "pl04.reference-class", "pl04.zeigarnik"],
      difficulty: 2,
    },
    {
      id: "pl04-l02-q5",
      type: "order",
      prompt: "Order the steps of reference-class forecasting.",
      items: [
        "Identify a class of genuinely similar past projects",
        "Collect their actual versus planned outcomes",
        "Read the median and a high percentile of the distribution",
        "Adjust modestly for real, specific differences",
        "Commit to the high percentile and set milestones on the median",
      ],
      explanation: md`Class, data, distribution, modest adjustment, then the two-number commitment.`,
      concepts: ["pl04.reference-class"],
      difficulty: 1,
    },
    {
      id: "pl04-l02-q6",
      type: "mcq",
      prompt: "What is the most accurate summary of the Zeigarnik effect today?",
      options: [
        "A robust memory law: unfinished tasks are remembered about twice as well",
        "Completely fabricated: Zeigarnik never ran the experiment",
        "The memory advantage has replicated inconsistently; the tendency to resume interrupted tasks (Ovsiankina) is more robust",
        "It only applies to waiters",
      ],
      answer: 2,
      explanation: md`Zeigarnik's 1927 study is real, but the memory effect has been inconsistent across replications. The resumption tendency, described by Ovsiankina in 1928, holds up better.`,
      concepts: ["pl04.zeigarnik"],
      difficulty: 2,
    },
    {
      id: "pl04-l02-q7",
      type: "decision",
      prompt: md`You estimated three months for a task. A colleague says, "You always run late, so just add a month." What is the best response?`,
      options: [
        { text: "Add the month and commit to four.", score: 0.4, feedback: "Better than three, but the buffer still comes from the inside view; Hofstadter's law predicts it will slip again." },
        { text: "Check how long the last few similar tasks took, set the commitment from that, and stage milestones.", score: 1, feedback: "The outside view, plus milestones against Parkinson's law." },
        { text: "Keep three months and work harder this time.", score: 0, feedback: "The classic planning fallacy: this time will be different." },
      ],
      explanation: md`Hofstadter's law is the joke version of the finding; the cure is data on similar past tasks, not a bigger guess.`,
      concepts: ["pl04.hofstadter-law", "pl04.reference-class"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl04-l02-f1", front: "Parkinson's law (exact words)", back: "\"Work expands so as to fill the time available for its completion.\"", concepts: ["pl04.parkinson-law"] },
    { id: "pl04-l02-f2", front: "Parkinson's law: origin", back: "A satirical essay by the naval historian C. Northcote Parkinson in The Economist, 1955, mocking the growth of bureaucracy.", concepts: ["pl04.parkinson-law"] },
    { id: "pl04-l02-f3", front: "Student syndrome", back: "Starting work only when the deadline is close (Goldratt, Critical Chain, 1997).", concepts: ["pl04.parkinson-law"] },
    { id: "pl04-l02-f4", front: "Hofstadter's law (exact words)", back: "\"It always takes longer than you expect, even when you take into account Hofstadter's Law.\" (Gödel, Escher, Bach, 1979)", concepts: ["pl04.hofstadter-law"] },
    { id: "pl04-l02-f5", front: "Planning fallacy: who and when", back: "Kahneman and Tversky, 1979.", concepts: ["pl04.planning-fallacy"] },
    { id: "pl04-l02-f6", front: "Planning fallacy: the mechanism", back: "The inside view: forecasting from this plan's steps and neglecting how similar past tasks actually went.", concepts: ["pl04.planning-fallacy"] },
    { id: "pl04-l02-f7", front: "Thesis study numbers (Buehler et al., 1994)", back: "Predicted about 34 days, actual about 56: roughly 64 % longer.", concepts: ["pl04.planning-fallacy"] },
    { id: "pl04-l02-f8", front: "Kahneman's Israeli curriculum project: planned versus actual", back: "The team estimated about 2 years; it took 8.", concepts: ["pl04.planning-fallacy"] },
    { id: "pl04-l02-f9", front: "Reference-class forecast", back: md`$T_{adj} = T_{in}\times r_{ref}$: expect at the median ratio, commit at a high percentile.`, concepts: ["pl04.reference-class"] },
    { id: "pl04-l02-f10", front: "Zeigarnik effect, honestly", back: "Zeigarnik (Berlin, 1927) found interrupted tasks recalled better, but replications have been inconsistent.", concepts: ["pl04.zeigarnik"] },
    { id: "pl04-l02-f11", front: "What reliably quiets an open loop?", back: "A specific written plan for it (Masicampo and Baumeister, 2011).", concepts: ["pl04.zeigarnik"] },
    { id: "pl04-l02-f12", front: "Which part of the Zeigarnik story holds up best?", back: "The urge to go back and finish an interrupted task (the Ovsiankina effect, 1928).", concepts: ["pl04.zeigarnik"] },
    { id: "pl04-l02-f13", front: "Why does adding a buffer to your own plan not cure the planning fallacy?", back: "The buffer is chosen from the same optimistic inside view; only data on similar past tasks (the outside view) corrects it.", concepts: ["pl04.planning-fallacy", "pl04.hofstadter-law"] },
    { id: "pl04-l02-f14", front: "At the ministry, how do you answer 'When will the tender documents be ready?'", back: "Not on the spot: check how long the last similar packages took, then give an expected and a committed date.", concepts: ["pl04.reference-class"] },
  ],
  scenarios: [
    {
      id: "pl04-s1",
      title: "The director wants a date",
      context: md`Illustrative. You lead the preparation of a feasibility study for a new solar site. In a meeting, your director says: "The minister's office wants to know when the study will be done. I need a date by the end of this meeting." Your detailed plan says 5 months. You have not yet checked past studies.`,
      start: "a",
      concepts: ["pl04.planning-fallacy", "pl04.reference-class", "pl04.parkinson-law"],
      nodes: {
        a: {
          md: md`Everyone is looking at you. What do you say?`,
          choices: [
            { text: "\"Five months.\"", next: "b", score: 2, feedback: "You gave the inside view as a commitment. The number will travel to the minister's office and become a promise." },
            { text: "\"My plan says five months. Similar studies usually take longer; give me until the end of the day to check the last few and I will send you an expected date and a committed date.\"", next: "c", score: 9, feedback: "You give a provisional figure, flag the risk, and ask for a short, specific delay to use the outside view." },
            { text: "\"It is impossible to say yet.\"", next: "d", score: 3, feedback: "True but unhelpful: the director needs something to work with." },
          ],
        },
        b: {
          md: md`Four months later, data collection has slipped by six weeks because of a site access delay. The minister's office asks why the study is late.`,
          choices: [
            { text: "Explain the access delay and promise to recover the time.", score: 3, feedback: "Recovering six weeks rarely happens; you are now making a second inside-view promise." },
            { text: "Give a revised date from the actual durations of similar past studies, explain what changed, and set fortnightly milestones.", score: 7, feedback: "The right repair, but it costs credibility that the outside view at the start would have saved." },
          ],
        },
        c: {
          md: md`You check: the last five similar studies ran 1.3, 1.4, 1.6, 1.6 and 2.0 times their plans. What do you send the director?`,
          choices: [
            { text: "\"Expected about 8 months, committed 10, with milestones: data by month 3, draft by month 6.\"", score: 10, feedback: "Median 1.6 gives 8 months; 2.0 gives 10. Honest outside, ambitious inside, and milestones guard against Parkinson's law." },
            { text: "\"Committed 10 months.\" No milestones.", score: 6, feedback: "Honest, but a distant single date invites the work to fill all ten months." },
            { text: "\"Five and a half months; we will push hard.\"", score: 2, feedback: "Back to the inside view under social pressure." },
          ],
        },
        d: {
          md: md`The director frowns: "I need something." What now?`,
          choices: [
            { text: "Offer a provisional range and a firm date by tonight after checking past studies.", next: "c", score: 7, feedback: "Recovered: a range plus a short, specific delay." },
            { text: "Say five months to end the discomfort.", next: "b", score: 1, feedback: "Social pressure produced the inside-view number." },
          ],
        },
      },
    },
  ],
};

export default lesson;
