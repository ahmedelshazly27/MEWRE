import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl09-l01",
  title: "Influence I: reciprocity, commitment, social proof and authority",
  summary:
    "Cialdini's principles of influence are shortcuts people use to decide whether to say yes. This lesson covers the first four: reciprocity, commitment and consistency, social proof and authority, with the classic experiments behind them, how strong the evidence really is, and how to use them honestly at the ministry, with investors and in the diwaniya.",
  minutes: 45,
  takeaway:
    "Reciprocity, commitment, social proof and authority are mostly reliable shortcuts to a yes; use them only when they are true, and name them in your head when they are used on you.",
  apply:
    "Before one important request at work this week, give something genuinely useful first and ask for one small, specific agreement (for example the evaluation criteria) before the big yes. Write one line afterwards on what happened.",
  objectives: [
    "You can name Cialdini's seven principles and state the first four in one sentence each.",
    "You can explain the mechanism behind each (why the shortcut exists) and its evidence strength.",
    "You can spot each lever in a real pitch, email or gift, including when it is used on you.",
    "You can write an honest request that uses at least three principles truthfully.",
  ],
  concepts: [
    { id: "pl09.influence-principles", name: "Cialdini's principles of influence", description: "Reciprocity, commitment and consistency, social proof, authority, liking, scarcity (Influence, 1984) and unity (added in Pre-Suasion, 2016): shortcuts that make a yes more likely, usually without careful thought.", competency: "pl-society", related: ["pl09.reciprocity", "pl09.commitment-consistency", "pl09.social-proof", "pl09.authority"] },
    { id: "pl09.reciprocity", name: "Reciprocity", description: "People feel obliged to return favours, gifts and concessions, even ones they did not ask for; the basis of the door-in-the-face technique.", competency: "pl-society", related: ["pl09.influence-principles"] },
    { id: "pl09.commitment-consistency", name: "Commitment and consistency", description: "Once people take a stand, especially an active, public and voluntary one, they feel pressure to act consistently with it; the basis of the foot-in-the-door technique.", competency: "pl-society", related: ["pl09.influence-principles"] },
    { id: "pl09.social-proof", name: "Social proof", description: "Under uncertainty, people decide what is correct by watching what similar others do.", competency: "pl-society", related: ["pl09.influence-principles"] },
    { id: "pl09.authority", name: "Authority", description: "People defer to legitimate experts and to the symbols of authority (titles, uniforms, credentials), sometimes beyond reason, as Milgram's obedience studies showed.", competency: "pl-society", related: ["pl09.influence-principles"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Why people say yes: the shortcuts behind compliance",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Almost everything you need at work is a yes from someone else: a director approving a pilot, a contractor accepting a schedule, an investor taking a second meeting. You are also on the receiving end every week: contractors who bring gifts, vendors who say "every ministry in the region uses us". Knowing these levers lets you ask better and notice when someone is working them on you.`,
        },
        {
          kind: "timeline",
          title: "From the gift to Influence: the ideas behind this lesson",
          events: [
            { year: 1925, label: "Mauss, The Gift", detail: "Gifts create obligations to give, receive and repay." },
            { year: 1935, label: "Sherif's norm experiment", detail: "Under uncertainty, people converge on a group answer." },
            { year: 1951, label: "Asch's line experiments", detail: "Some people go along with a group even against their own eyes." },
            { year: 1957, label: "Festinger's cognitive dissonance", detail: "Inconsistency is uncomfortable, so we change beliefs to fit actions." },
            { year: 1961, label: "Milgram starts his obedience studies", detail: "The same year as the Eichmann trial in Jerusalem." },
            { year: 1966, label: "Foot-in-the-door", detail: "Freedman and Fraser: a small yes makes a big yes easier." },
            { year: 1975, label: "Door-in-the-face", detail: "Cialdini and colleagues: a retreat is repaid with a concession." },
            { year: 1984, label: "Cialdini's Influence", detail: "Six principles for general readers." },
            { year: 2016, label: "Pre-Suasion adds unity", detail: "The seventh principle (lesson 2)." },
          ],
          caption: "Cialdini did not invent these tendencies: he gathered sixty years of research and his own fieldwork into one memorable list.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Robert Cialdini, and what was the world of 1984 like?",
          md: md`**Robert Cialdini** (born 1945) is an American social psychologist who spent most of his career at **Arizona State University**. In the early 1980s the United States was a booming consumer society: television advertising, telephone sales, door-to-door salesmen and charities collecting in airports were everywhere, and people were asking why they kept saying yes to things they did not want. Social psychology had spent the 1950s to the 1970s on dramatic experiments about conformity and obedience (you will meet them below). Cialdini's twist was to go **inside the sales world** himself, as a trainee, and then to write for ordinary readers rather than academics. *Influence* became one of the best-selling psychology books ever and is still read in business schools. That is why it matters: the principles describe what professional persuaders actually do, not only what happens in a laboratory.`,
        },
        {
          kind: "md",
          md: md`### Where the principles come from

**Robert Cialdini**, a social psychologist at Arizona State University, published **Influence: The Psychology of Persuasion** in 1984. Besides laboratory studies, he spent about three years in **participant observation**: training as a salesman, fundraiser and advertiser to see which techniques compliance professionals actually used. He grouped what he saw into six principles: **reciprocity, commitment and consistency, social proof, authority, liking and scarcity**. In **Pre-Suasion** (2016) he added a seventh, **unity** (shared identity), included in the expanded 2021 edition of Influence.

**The mechanism common to all seven:** we cannot analyse every decision, so we use **shortcuts** (heuristics) that are usually right. "If an expert says so, it is probably true." "If everyone is doing it, it is probably fine." Cialdini called the automatic response "click, whirr": a trigger feature appears and the behaviour plays out. The shortcuts work because they are mostly reliable, and that is exactly why they can be exploited.

**Evidence, overall:** the principles are well supported as broad tendencies, and they are among the most cited ideas in social psychology. But several famous single studies are small and old, and later **meta-analyses** usually find smaller and more conditional effects than the headline numbers. Treat each principle as "this pushes people in a direction", not "this guarantees a yes".

This lesson covers the first four. Lesson 2 covers liking, scarcity and unity.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Marcel Mauss and Alvin Gouldner?",
          md: md`**Marcel Mauss** (1872 to 1950) was a French anthropologist in Paris, the nephew and student of Émile Durkheim, one of the founders of sociology. The First World War (1914 to 1918) had just killed many of his colleagues and students when, in 1925, he published *The Gift*. Comparing societies across the world, including the islands of the western Pacific, where people passed shell necklaces and armbands around in long circles of exchange, and the feasts of the native peoples of the north-west coast of North America, he argued that **a gift is never free**: it carries three obligations, to give, to receive and to repay. **Alvin Gouldner** (1920 to 1980), an American sociologist, went further in 1960 and called reciprocity a norm found in almost every society. Why it matters: reciprocity is far older than marketing. Arab hospitality and the returned visit are expressions of it; salesmen only borrow it.`,
        },
        {
          kind: "md",
          md: md`### 1. Reciprocity

| | |
|---|---|
| **Statement** | People feel obliged to return what they have received: favours, gifts, information, concessions. |
| **Origin** | Described by sociologists and anthropologists long before Cialdini (Alvin Gouldner called it a near-universal "norm of reciprocity" in 1960; Marcel Mauss wrote on the gift in 1925). Classic experiment: **Dennis Regan (1971)**: participants who received an unrequested soft drink from a stranger later bought more raffle tickets from him. |
| **Why it holds** | Groups whose members repay favours can trade, share food and help each other safely over time. Feeling indebted is uncomfortable, and people relieve the discomfort by giving back, often more than they received. |
| **Evidence** | **Solid** as a general norm across cultures. Specific techniques (free samples, small gifts) work, but effect sizes vary by setting. |
| **Limits** | Weakens when the gift is seen as a tactic, when it is impersonal, or when the receiver has strong rules against accepting (for example public officials' gift rules). It can backfire if it feels like a bribe. |
| **Example** | **Door-in-the-face (rejection then retreat):** Cialdini and colleagues (1975) asked students to chaperone juvenile offenders to the zoo. Asked directly, about 17% agreed. Asked first to volunteer two hours a week for two years (everyone refused), then asked for the zoo trip, about 50% agreed. The retreat felt like a concession, which people repaid with a concession of their own. |
| **Say it well** | "He sent the full technical data before we even asked, and honestly that made me want to give his proposal a fair look. That is reciprocity at work, so I am checking the numbers twice." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Leon Festinger and Daryl Bem?",
          md: md`**Leon Festinger** (1919 to 1989) was an American psychologist, born in New York to Jewish immigrants from Russia. In 1954 he and two colleagues quietly joined a small group in the American Midwest whose leader announced that a great flood would end the world on a set date in December, and that the faithful would be rescued by a flying saucer. When nothing happened, the most committed members did not give up: they became more convinced and began recruiting. Festinger told the story in *When Prophecy Fails* (1956) and built the theory of **cognitive dissonance** (1957) on it: holding beliefs that clash with our actions is uncomfortable, so we often change the belief to fit what we did. **Daryl Bem** (born 1938), an American psychologist, offered a simpler explanation in 1967, **self-perception**: we work out our own attitudes by watching our own behaviour, as an outsider would. Both explain why a small yes changes the person who gives it.`,
        },
        {
          kind: "md",
          md: md`### 2. Commitment and consistency

| | |
|---|---|
| **Statement** | Once people take a stand, they feel pressure to behave consistently with it, especially if the commitment was active, public, effortful and freely chosen. |
| **Origin** | Draws on Leon Festinger's **cognitive dissonance** theory (1957) and Daryl Bem's **self-perception theory** (1967). Classic experiment: **Freedman and Fraser (1966)**, the original **foot-in-the-door** study. |
| **Why it holds** | Consistency is valued: an inconsistent person looks unreliable. And people infer their own attitudes from their actions ("I agreed to this, so I must care about it"). A small yes changes how you see yourself, which makes the next, larger yes easier. |
| **Evidence** | **Solid but smaller than the classic numbers.** In Freedman and Fraser's study, homeowners first asked to display a small "be a safe driver" sign later agreed to a large, ugly lawn sign at about 76%, against about 17% of those asked only for the large sign. Burger's 1999 review of foot-in-the-door studies found the average effect real but modest and dependent on conditions (for example, the first request must actually be performed). |
| **Limits** | Weak when the first commitment was coerced or paid for (people attribute it to the pressure, not to themselves), when the second request is far larger, or when too much time passes. Also, "consistency" can trap you in a bad decision (see the sunk cost fallacy in pl03). |
| **Example** | A contractor asks you to "just confirm by email that the revised schedule is reasonable in principle". A month later, that email is used to argue that you accepted the extension of time. |
| **Say it well** | "Before we discuss the full rollout, can we agree on one small thing today: the data we will use to judge the pilot? It is easier to stay aligned if we agree the yardstick first." |`,
        },
        {
          kind: "explain",
          prompt: "Why does a small first yes (the foot-in-the-door) make a later, larger yes more likely, and why does the effect weaken if the first yes was bought with a big reward?",
          answer: "Agreeing to something small changes how you see yourself: you watch your own action and conclude that you care about the cause (self-perception), and backing out later would feel inconsistent (dissonance). So the second request meets someone who already thinks of himself as a supporter. If the first yes was paid for or forced, you can explain it by the reward or the pressure instead of by your own attitude, so your self-image does not change and the ratchet does not click.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who were Muzafer Sherif and Solomon Asch?",
          md: md`Two of the founders of the study of conformity, both immigrants to the United States. **Muzafer Sherif** (1906 to 1988) was born in the Ottoman Empire, in what is now western Turkey, studied in Istanbul and at Harvard, and worked mostly in America. In 1935 he sat people in a completely dark room and showed them a still point of light, which seems to drift (an optical illusion). Alone, people gave very different estimates of how far it moved; in groups, their answers converged on a shared "norm" that they kept even when tested alone later. **Solomon Asch** (1907 to 1996) was born in Warsaw and came to New York as a boy. In the early 1950s, after the Second World War and during an anxious period of anti-communist pressure in America, he asked whether people would deny what they could plainly see. Shown lines of obviously different lengths, after hired actors all gave the same wrong answer, participants went along on about a third of the key trials, and most went along at least once. Sherif shows copying under **uncertainty**; Asch shows that the group pulls even when the answer is clear. Social proof stands on both.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What is the Behavioural Insights Team?",
          md: md`The **Behavioural Insights Team**, often called the "nudge unit", was set up in 2010 inside the British government's Cabinet Office, the department that supports the Prime Minister. It was inspired by the book *Nudge* (2008) by the American economist Richard Thaler and the legal scholar Cass Sunstein, which argued that governments could improve choices by small changes in how options are presented, without banning anything. The team's habit of testing letters and forms with **randomised trials** (some people get version A, others version B, chosen at random) gave real-world evidence on ideas such as social proof. It was later spun out of government as a company, and governments around the world have built similar units. Why it matters here: its tax letters are among the best evidence that social proof works outside the laboratory, and that the gains are real but modest.`,
        },
        {
          kind: "md",
          md: md`### 3. Social proof

| | |
|---|---|
| **Statement** | When unsure what to do, people look at what similar others are doing and copy it. |
| **Origin** | Builds on Muzafer Sherif's norm experiments (1935) and Solomon Asch's conformity studies (1950s). Field example: **Milgram, Bickman and Berkowitz (1969)**: the more people stood on a New York pavement looking up at a building, the more passers-by stopped and looked up too. Hotel towel study: **Goldstein, Cialdini and Griskevicius (2008)**. |
| **Why it holds** | Other people's choices carry information: if many similar people chose something, it is often a good choice. Copying is cheap and usually safe. The effect is strongest under **uncertainty** and when the others are **similar** to us. |
| **Evidence** | **Solid in general, mixed for specific messages.** In the towel study, a card saying most guests reused towels raised reuse from about 35% to about 44%; some later replications found smaller or no effects. Government trials (for example the UK Behavioural Insights Team's tax letters saying most people pay on time) report real but modest gains. |
| **Limits** | Works poorly when people are confident, when the "others" are not similar, or when the message accidentally shows that a bad behaviour is common ("so many people litter here" normalises littering). It can also spread errors: herding in markets, rumours in WhatsApp groups. |
| **Example** | An investor asks "who else is in the round?" before looking at your numbers. The answer changes their uncertainty, not your company. |
| **Say it well** | "Three GCC utilities already run this kind of tender, which is reassuring, but let us check whether their conditions are actually like ours." |`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Stanley Milgram, and why did he study obedience in 1961?",
          md: md`**Stanley Milgram** (1933 to 1984) was an American psychologist, the son of Jewish immigrants in New York. During the **Second World War** (1939 to 1945), Nazi Germany murdered about six million Jews in the **Holocaust**, a genocide carried out by a vast machine of officials, soldiers and clerks, many of whom later said they had only followed orders. In April 1961 one of its chief organisers, **Adolf Eichmann**, went on trial in Jerusalem, and the trial was followed around the world. That summer Milgram, a young professor at **Yale University** in Connecticut, began his experiments to ask a disturbing question: would ordinary Americans hurt a stranger simply because a man in a laboratory coat told them to? Volunteers, as "teachers", were told to give a "learner" (an actor, who received no real shocks) stronger and stronger electric shocks for wrong answers. Later, at the City University of New York, he also ran the pavement study you met above. Fifty years on, the Australian psychologist and writer **Gina Perry** went through his archive at Yale for her book *Behind the Shock Machine* (2012). Milgram matters because his studies are the most famous evidence for the authority principle, and because they are still argued about.`,
        },
        {
          kind: "md",
          md: md`### 4. Authority

| | |
|---|---|
| **Statement** | People defer to legitimate experts and to the symbols of authority (titles, uniforms, credentials), sometimes beyond reason. |
| **Origin** | **Stanley Milgram's obedience experiments** at Yale (published 1963): in the best-known version, about 65% of participants continued to the maximum 450-volt level when instructed by an experimenter. |
| **Why it holds** | Following genuine experts is usually efficient: doctors, engineers and pilots usually know better. The shortcut is to respond to the signals of expertise, which can be faked or extended beyond the expert's field. |
| **Evidence** | **Solid that authority cues increase compliance; contested in the detail of Milgram.** Milgram ran many variations, and compliance fell sharply when the experimenter was absent or when peers refused. Later archival work (for example Gina Perry's) questioned how consistently the script was followed and how many participants believed the shocks were real. |
| **Limits** | Weakens when the authority is seen as self-interested, out of their field, or illegitimate, and when others visibly disagree. In Kuwait, rank (a وكيل, a sheikh, a senior engineer) carries great weight; that is a reason to check claims, not to stop checking. |
| **Example** | A vendor presents a "Professor" on stage who turns out to be the vendor's paid adviser in an unrelated field. |
| **Say it well** | "His title is impressive, but this is outside his field, so I would like a second opinion from someone who has run a grid study." |`,
        },
        {
          kind: "chart",
          chart: "bar",
          title: "Two classic compliance experiments (% who agreed to the target request)",
          xKey: "study",
          yLabel: "% agreeing",
          series: [
            { key: "direct", label: "Asked directly" },
            { key: "technique", label: "After the technique" },
          ],
          data: [
            { study: "Foot-in-the-door (Freedman and Fraser 1966)", direct: 17, technique: 76 },
            { study: "Door-in-the-face (Cialdini et al. 1975)", direct: 17, technique: 50 },
          ],
          caption: "Headline results of two single classic studies. Later reviews find the average effects real but much smaller and conditional. Use these numbers to remember the direction, not the size.",
        },
        {
          kind: "explain",
          prompt: "Cialdini says the shortcuts work because they are usually right. Using authority as your example, explain why that same fact makes them easy to exploit.",
          answer: "Following real experts is normally efficient: a doctor or an experienced grid engineer usually does know better, so deferring saves time and is mostly correct. But we respond to the signals of expertise (a title, a uniform, a confident tone), not to the expertise itself, because checking it would defeat the purpose of the shortcut. Anyone who can fake the signal, or carry a real title outside its field, gets the benefit without the substance. The more reliable a shortcut is in general, the less we question it, and the more valuable it is to fake.",
        },
      ],
    },
    {
      layer: "applied",
      title: "Taking a pitch apart, lever by lever",
      blocks: [
        {
          kind: "worked",
          mode: "worked",
          title: "A contractor's approach at the ministry",
          given: md`Illustrative. A solar EPC contractor's regional manager visits your office. He brings a box of good dates for the team, hands you a printed market study "we prepared for you", mentions that "the Saudi and Omani utilities are already working with us on this", introduces his colleague as "Dr. Khalid, our technical director", and at the end asks: "Could you just confirm in writing that our design approach is acceptable in principle? Nothing binding."`,
          steps: [
            { md: md`**Reciprocity:** the dates and the "prepared for you" study are unrequested gifts. They create a mild sense of debt. The study may still be useful; note that you received it, and check your ministry's gift rules before accepting anything of value.` },
            { md: md`**Social proof:** "Saudi and Omani utilities are working with us." Ask what exactly: a contract, a pilot, a meeting? Under uncertainty, this claim will move you more than it should. Ask for names you can verify.` },
            { md: md`**Authority:** "Dr. Khalid, our technical director." A doctorate in what? Is he independent? Authority cues are information, but only within the person's field and interest.` },
            { md: md`**Commitment and consistency:** "Confirm in writing ... nothing binding." A small written commitment is the foot in the door. Later it can be quoted in a dispute or a tender evaluation as evidence that the ministry accepted the approach.` },
            { md: md`**Your response:** thank him warmly (courtesy is not a commitment), accept the study as information, decline the written confirmation ("we evaluate design approaches only through the formal process"), and ask for verifiable references.` },
          ],
          result: md`Four levers in one ten-minute visit, none of them illegal and most of them normal business courtesy. The skill is not to be suspicious of everyone, but to name the lever in your head and separate the feeling it creates from the evidence you actually have.`,
        },
        {
          kind: "md",
          md: md`### Drill: name the lever (say the answer out loud before you check)

| Sentence | Lever |
|---|---|
| "Most directors in your sector have already signed up for the briefing." | Social proof |
| "I have reduced my original request from three engineers to one." | Reciprocity (a concession: door-in-the-face) |
| "You said last week that data quality was the priority, so this tool fits what you asked for." | Commitment and consistency |
| "As the IEA's former adviser, I can tell you this technology is ready." | Authority |
| "I brought you the summary of the regulation, no charge, I thought it might help." | Reciprocity (a gift) |
| "Just sign up for the free newsletter first." | Commitment (a small first step) |

Repeat the drill with ads, LinkedIn posts and emails you receive this week. Naming the lever takes two seconds and protects you from most of its pull.`,
        },
        {
          kind: "question",
          question: {
            id: "pl09-l01-p1",
            type: "multi",
            prompt: md`An investor email reads: "Great to meet you. I have attached our portfolio's market map for your sector, no strings. Two funds you know have already taken a look at deals like yours. Our partner, a former energy minister, would love to join the next call. Could you confirm you would give us first look at the round?" Which principles are being used? (Select all that apply.)`,
            options: ["Reciprocity", "Social proof", "Authority", "Commitment and consistency", "Scarcity"],
            answer: [0, 1, 2, 3],
            explanation: md`The free market map (reciprocity), other funds looking (social proof), the former minister (authority) and the "first look" confirmation (a small commitment that will later be used for consistency). Nothing in it says supply is limited, so there is no scarcity lever.`,
            concepts: ["pl09.reciprocity", "pl09.social-proof", "pl09.authority", "pl09.commitment-consistency"],
            difficulty: 2,
          },
        },
      ],
    },
    {
      layer: "field",
      title: "Using the four honestly, and defending against them",
      blocks: [
        {
          kind: "md",
          md: md`### At the ministry

- **Reciprocity:** give first, and give real value. Send the director the one-page summary of a new regulation before the meeting. Share credit in the committee. Help a colleague in another department with data; you will need their signature later.
- **Commitment:** get small, specific, written agreements on the method before you ask for the decision: "Can we agree the evaluation criteria today?" A director who agreed the yardstick finds it hard to reject a result that meets it.
- **Social proof:** cite comparable bodies, not just big names: "DEWA and Oman's procurer have run this kind of auction" carries weight only if you can say what they did and what happened.
- **Authority:** borrow legitimate authority (a KISR study, an IRENA report, a consultant's independent review) and state your own expertise early and briefly. Cialdini notes that a short, factual introduction of credentials by someone else works better than self-praise.

### With investors and in the diwaniya

- Investors use all four on you, and you use them on investors. "Who else is in the round?" is a social proof question; answer with facts, not hints.
- In the diwaniya, reciprocity is the culture itself (hospitality, visits returned, favours remembered). The same norm is what makes a request from someone you owe hard to refuse. Know which you are in: a relationship or a transaction.`,
        },
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Gifts that become obligations.** In a public body, a gift from a bidder can create a conflict of interest even if you feel uninfluenced. Follow your ministry's rules on gifts and the guidance of Kuwait's Anti-Corruption Authority (Nazaha); when in doubt, decline politely or register it.
- **Fake social proof.** "Everyone is using it" without names is a red flag. When you use social proof yourself, use only claims you can back with names and facts.
- **Commitment traps on yourself.** Having said in a meeting that a project will be ready by summer, you defend the date long after the evidence changed. Consistency is not a virtue when the facts move.
- **Hiding behind authority.** "The consultant said so" is not a reason a minister will accept if the consultant was wrong. Own the judgement.`,
        },
        {
          kind: "checklist",
          title: "Before you make an important ask",
          items: [
            "What real value have I given this person first (information, help, credit)?",
            "What small, honest agreement can I secure before the big request?",
            "Which comparable people or bodies have done this, and can I name them?",
            "Whose legitimate expertise supports this, and is it within their field?",
            "Is every claim true and verifiable? Would I be comfortable if they knew exactly which levers I used?",
          ],
        },
        {
          kind: "question",
          question: {
            id: "pl09-l01-p2",
            type: "short",
            prompt: md`Write the message (email or the three to five sentences you would say in person) asking your director to approve a six-month monitoring pilot on one solar plant. Use at least three of the four principles from this lesson, honestly. After the message, label which principle each sentence uses.`,
            rubric: [
              "Uses at least three of reciprocity, commitment and consistency, social proof and authority, and labels them correctly.",
              "Every claim is plausibly true and verifiable (no invented names, results or endorsements).",
              "Includes a small, specific commitment the director can make first (criteria, scope, a review date) rather than only the big yes.",
              "Social proof refers to comparable bodies or people and says what they did; authority cites a legitimate source within its field.",
              "Short, respectful register suited to a senior official; ends with one clear request.",
            ],
            modelAnswer: md`"Good morning. As you asked last month, I have put the plant's soiling and availability data for the past year on one page (attached), so you have it before the budget meeting. [Reciprocity, and commitment: it links to his stated priority.] KISR's solar team has published measured soiling losses for desert sites in Kuwait, and other Gulf utilities use plant monitoring of this kind, so we would not be first. [Authority within its field; social proof from comparable bodies.] Before any wider decision, could we agree today on the three measures that would make the pilot a success: data availability, measured energy recovered and cost per MWh? [Small commitment first.] If those are acceptable, I would ask your approval for a six-month pilot on one plant, with a review with you at month three."

Labels: sentence 1 reciprocity and consistency with his priority; sentence 2 authority and social proof; sentence 3 commitment; sentence 4 the single clear request.`,
            explanation: md`A strong answer gives real value first, anchors on what the director already cares about, cites verifiable comparable bodies, and asks for a small agreement before the larger one. It never invents an endorsement.`,
            concepts: ["pl09.reciprocity", "pl09.commitment-consistency", "pl09.social-proof", "pl09.authority"],
            difficulty: 2,
          },
        },
        { kind: "scenario", scenario: "pl09-s1" },
        { kind: "sources", refs: ["pl09-r1"] },
      ],
    },
  ],
  quiz: [
    {
      id: "pl09-l01-q1",
      type: "mcq",
      prompt: "Which principle did Cialdini add in Pre-Suasion (2016) to the original six?",
      options: ["Liking", "Unity", "Scarcity", "Authority"],
      answer: 1,
      explanation: md`The original six (1984) are reciprocity, commitment and consistency, social proof, authority, liking and scarcity. **Unity**, shared identity, was added in 2016 and appears in the 2021 expanded edition.`,
      concepts: ["pl09.influence-principles"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl09-l01-q2",
      type: "mcq",
      prompt: "In the door-in-the-face technique, why does the smaller second request succeed more often?",
      options: [
        "People forget the first request",
        "The retreat looks like a concession, and people reciprocate with a concession of their own",
        "The first request makes the requester look like an authority",
        "People want to be consistent with refusing",
      ],
      answer: 1,
      explanation: md`It is a reciprocity effect: you gave something up, so they feel they should give something back. It also creates a contrast that makes the second request look small.`,
      concepts: ["pl09.reciprocity"],
      difficulty: 1,
    },
    {
      id: "pl09-l01-q3",
      type: "multi",
      prompt: "Which make a commitment more likely to drive later consistent behaviour? (Select all that apply.)",
      options: ["It is written or active", "It is made in public", "It is freely chosen", "It was paid for with a large reward", "It took some effort"],
      answer: [0, 1, 2, 4],
      explanation: md`Active, public, effortful and voluntary commitments stick, because people infer "I must believe this". A large reward lets them explain it away: "I only did it for the money".`,
      concepts: ["pl09.commitment-consistency"],
      difficulty: 2,
    },
    {
      id: "pl09-l01-q4",
      type: "mcq",
      prompt: "When is social proof strongest?",
      options: [
        "When people are confident and the others are strangers",
        "When people are uncertain and the others are similar to them",
        "When the behaviour is described as rare",
        "When an authority disagrees with the crowd",
      ],
      answer: 1,
      explanation: md`Uncertainty makes other people's choices informative, and similarity makes them relevant.`,
      concepts: ["pl09.social-proof"],
      difficulty: 1,
    },
    {
      id: "pl09-l01-q5",
      type: "decision",
      prompt: md`A bidder in an open tender sends your team an expensive gift basket for Eid with a card: "With our best wishes and respect." What do you do?`,
      options: [
        { text: "Share it with the team; it is only a seasonal courtesy.", score: 0.2, feedback: "Seasonal or not, a gift from an active bidder creates a reciprocity pull and a conflict-of-interest risk." },
        { text: "Thank them courteously, decline or register the gift according to the ministry's rules, and make sure nobody on the evaluation committee keeps it.", score: 1, feedback: "Preserves the relationship and the integrity of the tender. Courtesy and compliance together." },
        { text: "Return it with a sharp note about corruption.", score: 0.4, feedback: "Correct instinct, wrong tone. A polite decline protects you without insulting a party you may work with." },
      ],
      explanation: md`Reciprocity works even on people who think they are immune. During a tender, the only safe answer is the formal one, delivered politely.`,
      concepts: ["pl09.reciprocity"],
      difficulty: 2,
      diagnostic: true,
    },
    {
      id: "pl09-l01-q6",
      type: "mcq",
      prompt: "What is the fairest summary of the evidence on Milgram's obedience studies?",
      options: [
        "They were fully debunked and show nothing",
        "About 65% always obey any authority, in every setting",
        "Authority cues clearly increase compliance, but obedience varied widely across variations, and later archival work raised doubts about procedure and belief",
        "They proved that people enjoy hurting others",
      ],
      answer: 2,
      explanation: md`The 65% figure comes from one version. Obedience dropped sharply when the experimenter was absent or peers refused, and later archival work questioned parts of the method. The broad finding on authority stands; the single number does not generalise.`,
      concepts: ["pl09.authority"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl09-l01-f1", front: "Cialdini's principles of influence: what do all seven have in common?", back: "Each is a mental shortcut that is usually right, so it makes a yes more likely without careful thought.", concepts: ["pl09.influence-principles"] },
    { id: "pl09-l01-f2", front: "Influence: first published", back: "1984, Robert Cialdini. Unity added in Pre-Suasion (2016), in the 2021 expanded edition.", concepts: ["pl09.influence-principles"] },
    { id: "pl09-l01-f3", front: "Click, whirr", back: "Cialdini's phrase for an automatic response: a trigger appears and the behaviour plays out without thought.", concepts: ["pl09.influence-principles"] },
    { id: "pl09-l01-f4", front: "Reciprocity in one sentence", back: "People feel obliged to return favours, gifts and concessions, even unrequested ones.", concepts: ["pl09.reciprocity"] },
    { id: "pl09-l01-f5", front: "Door-in-the-face", back: "Big request (refused), then the real smaller one. Cialdini et al. 1975: about 17% to 50%. Works through reciprocal concession.", concepts: ["pl09.reciprocity"] },
    { id: "pl09-l01-f6", front: "Foot-in-the-door", back: "Small request first, then the big one. Freedman and Fraser 1966: about 17% to 76%. Real but smaller on average (Burger 1999).", concepts: ["pl09.commitment-consistency"] },
    { id: "pl09-l01-f7", front: "Commitment and consistency: why does a commitment bought with a large reward stick less than a freely chosen one?", back: "You can explain it by the reward (\"I only did it for the money\"), so your view of yourself does not change.", concepts: ["pl09.commitment-consistency"] },
    { id: "pl09-l01-f8", front: "Social proof is strongest when", back: "People are uncertain and the others are similar to them.", concepts: ["pl09.social-proof"] },
    { id: "pl09-l01-f9", front: "Milgram's 65%", back: "One version of the obedience study (1963). Varied widely across versions; method later questioned. Authority cues matter; the number does not generalise.", concepts: ["pl09.authority"] },
    { id: "pl09-l01-f10", front: "Defence against any lever", back: "Name it in your head, then separate the feeling it creates from the evidence you have.", concepts: ["pl09.influence-principles"] },
    { id: "pl09-l01-f11", front: "Reciprocity: why does the norm exist at all?", back: "Groups whose members repay favours can trade and help each other safely, so owing feels uncomfortable until we give back.", concepts: ["pl09.reciprocity"] },
    { id: "pl09-l01-f12", front: "Social proof: when does it backfire?", back: "When the message shows a bad behaviour is common (\"so many people litter here\"), which makes it look normal.", concepts: ["pl09.social-proof"] },
    { id: "pl09-l01-f13", front: "Milgram's obedience studies (Yale, 1961): which trial prompted them?", back: "The trial in Jerusalem of Adolf Eichmann, an organiser of the Holocaust who said he had only followed orders.", concepts: ["pl09.authority"] },
    { id: "pl09-l01-f14", front: "At the ministry: where does reciprocity bite hardest?", back: "Gifts, dinners and free studies from bidders during a tender: decline or register them under the rules.", concepts: ["pl09.reciprocity"] },
  ],
  scenarios: [
    {
      id: "pl09-s1",
      title: "The helpful contractor",
      dayInLife: true,
      context: md`Illustrative. You are the project manager on a ministry solar tender in evaluation. A bidder's country manager, whom you met at a conference, calls to say he has "an independent study on Kuwaiti dust losses" that he would like to give you, and invites you to dinner at a good restaurant to discuss it.`,
      start: "a",
      concepts: ["pl09.reciprocity", "pl09.commitment-consistency", "pl09.authority"],
      nodes: {
        a: {
          md: md`How do you respond to the dinner invitation?`,
          choices: [
            { text: "Accept: it is only dinner, and the study could be useful.", score: 1, feedback: "During evaluation, a dinner with a bidder is exactly the kind of favour that creates a reciprocity debt and an audit problem.", next: "b" },
            { text: "Thank him warmly, decline the dinner because the tender is in evaluation, and ask him to submit the study through the formal channel if it is relevant.", score: 10, feedback: "Courteous and clean. The information can still reach you, without the debt.", next: "c" },
            { text: "Tell him you cannot talk to bidders and hang up.", score: 4, feedback: "Correct rule, poor manners. In Kuwait relationships outlast tenders; decline the favour, not the person.", next: "c" },
          ],
        },
        b: {
          md: md`At dinner he says: "Just between us, can you confirm our approach to cleaning is what the ministry wants? I will not quote you."`,
          choices: [
            { text: "Give a general, harmless answer to be polite.", score: 1, feedback: "Even a vague confirmation is a commitment that can be quoted, and it is unequal information for one bidder." },
            { text: "Say you cannot discuss the evaluation, pay your share or leave early, and report the contact to the committee chair.", score: 7, feedback: "Recovers the situation. Reporting protects you; it would have been better not to go." },
          ],
        },
        c: {
          md: md`The study arrives formally. It is authored by "an independent expert", who turns out to be a consultant retained by the same bidder.`,
          choices: [
            { text: "Use it as one input, note the author's interest in the file, and check its key numbers against KISR or other independent measurements.", score: 10, feedback: "Authority is information within its field and interest. Disclose the conflict and verify." },
            { text: "Discard it as biased.", score: 5, feedback: "Its data may still be good. Interested sources are not wrong by default; they need checking." },
            { text: "Cite it in the evaluation report as an independent study.", score: 0, feedback: "Misrepresents the source and would favour one bidder. Never." },
          ],
        },
      },
    },
  ],
};

export default lesson;
