import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl22-l04",
  title: "Ethics in everyday decisions",
  summary:
    "How to bring ethics into ordinary work and family decisions: the three classic lenses (consequences, duties, character) alongside religious ethics such as the maqasid al-sharia; the golden rule as it appears across traditions, with its limits; ethical fading, the way good people stop seeing the ethical side of a decision (the Ford Pinto case); and the front-page test. Ends with a short check you can run before signing anything.",
  minutes: 30,
  takeaway:
    "Most ethical failures come not from bad people choosing evil but from good people not noticing that a decision is ethical at all; name the ethical question before you decide.",
  apply:
    "Before your next decision this week that involves a supplier, a hire, a gift or a favour, run the five-step check from this lesson in writing (five lines). Note whether it changed what you did or how you explained it.",
  objectives: [
    "You can apply the three classic ethical lenses and recognise religious ethics, such as the maqasid al-sharia, as a source of moral reasoning.",
    "You can state the golden rule as found in at least three traditions, and say when it fails.",
    "You can explain ethical fading, its mechanisms, and the Ford Pinto case, with the right caveats.",
    "You can use the front-page test and a short ethics check on a real work decision.",
  ],
  concepts: [
    { id: "pl22.ethical-lenses", name: "Ethical lenses", description: "Three classic ways to judge an action: by its consequences (utilitarianism), by duties and rules (Kant), and by what a person of good character would do (virtue ethics); religious traditions add revealed law and its purposes, such as the maqasid al-sharia.", competency: "pl-philosophy", related: ["pl10.utilitarianism", "pl10.categorical-imperative", "pl10.golden-mean", "pl22.golden-rule"] },
    { id: "pl22.golden-rule", name: "The golden rule", description: "Treat others as you would want to be treated (or do not do to them what you would hate done to you); found in Confucian, Jewish, Christian, Islamic and other traditions; it fails when people's preferences differ.", competency: "pl-philosophy", related: ["pl22.ethical-lenses"] },
    { id: "pl22.ethical-fading", name: "Ethical fading", description: "Tenbrunsel and Messick (2004): through euphemism, framing as a business or technical decision, small steps and self-deception, the ethical side of a decision fades from view, so decent people act badly without noticing.", competency: "pl-philosophy", related: ["pl22.front-page-test"] },
    { id: "pl22.front-page-test", name: "The front-page test", description: "Associated with Warren Buffett (1991): would you be comfortable if this act appeared tomorrow on the front page, written by an informed and critical reporter, read by your family? A quick way to make the ethical side visible.", competency: "pl-philosophy", related: ["pl22.ethical-fading"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Lenses, a rule shared across traditions, and why good people miss things",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`As a project manager at a ministry and a founder, you make decisions every week that touch other people's money, jobs and safety: a tender evaluation, a gift at Eid, a relative asking for a favour, a test result that would delay a launch. Almost none of them arrive labelled "ethics". This lesson gives you the tools to see the ethical question in time, reason about it with more than one lens, and explain your decision so that it would survive scrutiny.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: three classic lenses, and religious ethics

| Lens | The question it asks | Thinkers | Typical blind spot |
|---|---|---|---|
| **Consequences** | Which option produces the most good, counting everyone affected equally? | Bentham, Mill (utilitarianism) | Can justify harming a few for the many |
| **Duties and rules** | What would I be doing if everyone acted this way? Am I using someone merely as a means? | Kant | Rules can conflict, and rigid rules can lead to harm |
| **Character** | What would a person of practical wisdom and good character do here? | Aristotle (virtue ethics), Confucius | Vague when good people disagree |

Most real decisions look clearer when you run all three: if they agree, you can act with confidence; if they disagree, you have found the real dilemma.

For most people in the world, ethics is also grounded in **religious tradition**: revealed law and guidance, interpreted by scholars and lived in a community. Examples: **halakha** (Jewish law), Christian **natural law** thinking (Thomas Aquinas), the Buddhist **five precepts** (refraining from killing, stealing, sexual misconduct, false speech and intoxicants), and in Islam the **sharia** with its stated purposes, the **maqasid**. These traditions use all three lenses inside them: rules, consequences (the public interest, maslaha) and character (akhlaq).`,
        },
        { kind: "xref", to: "pl10-l04", note: "Kant, utilitarianism and the trolley problem are taught in depth in Philosophy and wisdom traditions, lesson 4; Aristotle's golden mean in lesson 2." },
        {
          kind: "callout",
          tone: "context",
          title: "What are the maqasid al-sharia?",
          md: md`**Maqasid al-sharia** means "the purposes of the sharia". The theologian and jurist **al-Ghazali** (1058 to 1111), writing in the Seljuk period when Baghdad was still the Abbasid capital, summarised in his work on legal theory, *al-Mustasfa*, that the law aims to protect five essentials: **religion, life, intellect, lineage and property**. In the fourteenth century **al-Shatibi** (died 1388), a scholar in Granada, the last Muslim kingdom in al-Andalus, developed the idea into a full theory in *al-Muwafaqat*. Modern scholars use the maqasid to reason about new questions (finance, medicine, the environment) by asking which purposes a ruling serves. Scholars differ on how far the maqasid can guide rulings directly.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Hillel?",
          md: md`**Hillel** (often called Hillel the Elder) was a leading Jewish sage in **Jerusalem** in the late first century BCE and early first century CE, when Judea was ruled by King Herod under the Roman Empire and the Second Temple still stood. He founded an influential school of interpretation of Jewish law, known for its gentleness, and is one of the most quoted figures of the Talmud. His most famous saying answers a man who asked to be taught the whole Torah "while standing on one foot".`,
        },
        {
          kind: "md",
          md: md`### Idea 2: the golden rule across traditions

| | |
|---|---|
| **Statement to remember** | "Treat others as you would want to be treated; in its negative form, do not do to others what you would hate done to you." |
| **Where it appears** | **Confucius**, *Analects* 15.24: asked for one word to guide a whole life, he answers reciprocity (shu): "What you do not want done to yourself, do not do to others." **Hillel** (Talmud, Shabbat 31a): "What is hateful to you, do not do to your fellow. That is the whole Torah; the rest is commentary; go and learn." **Jesus** (Matthew 7:12): "Do to others what you would have them do to you." A **hadith** reported by al-Bukhari and Muslim (number 13 in al-Nawawi's Forty): "None of you truly believes until he loves for his brother what he loves for himself." Similar teachings appear in Hindu, Buddhist and other traditions. |
| **Why it works** | It forces a **switch of perspective**: you imagine being on the receiving end. That single move catches many self-serving decisions. |
| **When it fails** | When people's preferences differ. George Bernard Shaw joked: "Do not do unto others as you would that they should do unto you. Their tastes may not be the same." It also does not say how to weigh conflicts between several people, and Kant thought it too weak to ground duties on its own. A common refinement is the "platinum rule": treat others as **they** would want to be treated, within what is right. |
| **Non-example** | "I would accept a gift from a contractor, so it is fine for my team to accept one." The golden rule asks how the **other affected parties** (the rival bidders, the public) would see it, not only what you would accept. |
| **Say it well** | "Almost every tradition has a version of the golden rule, from Confucius and Hillel to the Gospel and the hadith; it is the closest thing we have to a shared ethical starting point." |`,
        },
        {
          kind: "explain",
          prompt: "Why does the golden rule catch many bad decisions, and why can it still mislead you?",
          answer: md`It forces you to imagine being the person affected, which exposes decisions that only look fine from your own seat (a rival bidder, a junior colleague, a customer). But it uses your own preferences as the measure, and others may want different things, so applied literally it can impose your tastes. And with several affected parties pulling different ways, it does not tell you whom to put first; you need the other lenses for that.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What was the Ford Pinto case?",
          md: md`The **Ford Pinto** was a small, cheap American car sold from 1971 to 1980, launched in a hurry to compete with Japanese and German imports. Its fuel tank design made it vulnerable to fires in rear-end collisions. Investigations by journalists (a 1977 *Mother Jones* article) and regulators followed, and in 1978 Ford recalled about 1.5 million Pintos. In the early 1970s **Dennis Gioia** was Ford's field recall coordinator. He reviewed early reports of Pinto fires and twice did not recommend a recall. Later, as a professor, he wrote a well-known 1992 article on why: the cases fitted his routine "scripts" for recalls, and he did not see the decision as an ethical one at the time.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: ethical fading

| | |
|---|---|
| **Statement to remember** | "Ethical fading is when the ethical side of a decision drops out of sight, so decent people do wrong without feeling that they chose to." |
| **Origin** | **Ann Tenbrunsel** and **David Messick** (2004), part of the field of **behavioural ethics**, which studies how ordinary people actually make moral choices; popularised in Max Bazerman and Tenbrunsel's *Blind Spots* (2011). |
| **How it happens** | **Euphemism** ("aggressive accounting", "facilitation payment"); **framing** a choice as purely a business, legal or technical decision; **small steps**, where each step is only slightly worse than the last; **self-deception** after the fact ("everyone does it"); and **routine scripts**, as in Gioia's recall office. |
| **Evidence strength** | **Moderate.** The idea rests on case analyses and lab studies, and fits much of what investigations of corporate scandals find. Behavioural ethics has had its own replication problems: a well-known 2012 study claiming that signing an honesty pledge at the top of a form reduced cheating was retracted in 2021 after problems with its data. Treat specific experimental effects with caution; the broad pattern (framing changes what people notice) is well supported. |
| **Example in your world** | A team calls a change to the evaluation criteria after bids are opened "a technical clarification". The label makes it feel routine; the effect may be to favour one bidder. |
| **Non-example** | A genuine dilemma that you see clearly and decide openly (for example, choosing between two bidders on a documented trade-off) is not ethical fading, even if you later think you chose wrongly. |
| **Say it well** | "The danger is less that we choose wrong than that we stop seeing the choice: what researchers call ethical fading." |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "The Pinto story is often told wrongly",
          md: md`Popular retellings say Ford wrote a memo deciding it was cheaper to pay for deaths than fix the Pinto. The famous cost-benefit document (the "Grush-Saunby" report) was in fact submitted to the US regulator about a proposed fuel-leakage standard for all vehicles, not a decision about the Pinto. The death toll is also disputed: a 1991 legal analysis by Gary Schwartz counted 27 deaths in rear-impact fires, far below the hundreds claimed in 1977. Use the case for what is well documented: Gioia's own account of not seeing the ethical question.`,
        },
        {
          kind: "explain",
          prompt: "Why did Dennis Gioia, by his own account, fail to recommend a Pinto recall, and what does that tell you about where ethical failures come from?",
          answer: md`He handled many reports through routine scripts: a few fire reports did not match the patterns that triggered a recall, and the decision felt technical, not moral. The ethical question faded from view rather than being weighed and rejected. That suggests many ethical failures come from how decisions are framed and processed, not from people consciously choosing to do harm, so the fix is to make the ethical question visible early.`,
        },
      ],
    },
    {
      layer: "applied",
      title: "Making the ethical question visible",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who is Warren Buffett, and what was the Salomon scandal?",
          md: md`**Warren Buffett** (born 1930) is an American investor who built Berkshire Hathaway into one of the world's largest companies. In **1991** it emerged that a trader at **Salomon Brothers**, a major Wall Street bank in which Berkshire had invested, had submitted false bids in US Treasury bond auctions, and that senior managers had known and not reported it promptly. Buffett became interim chairman to save the firm. In September 1991 he testified to the US Congress, and he told Salomon's staff that he could understand losing money for the firm but would be ruthless about losing any of its reputation. With that he gave employees a simple test for any doubtful act.`,
        },
        {
          kind: "md",
          md: md`### Idea 4: the front-page test

| | |
|---|---|
| **Statement to remember** | "Would you be comfortable if this act appeared on tomorrow's front page, written by an informed and critical reporter, and read by your family and friends?" |
| **Why it works** | It counters ethical fading: it removes the euphemism (the reporter will not call it a "clarification"), widens the frame from the business to the public, and brings in the people whose opinion of you matters most. |
| **Limits** | It tests **appearance and reputation**, not rightness: some right actions are unpopular, and some wrong ones would not make the news. It can also push towards excessive caution. Use it as an alarm, not a verdict. |
| **Say it well** | "Before signing, I ask the front-page question: if a good journalist wrote this up tomorrow, would I be comfortable with my family reading it?" |`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Wording to check",
          md: md`The front-page test is widely quoted from Buffett's 1991 Salomon communications and his later memos to Berkshire managers; the exact wording varies between sources. The line about losing money versus reputation is from his September 1991 testimony as usually quoted. Check a primary source before quoting either word for word.`,
        },
        {
          kind: "flow",
          title: "A five-step ethics check before you decide",
          steps: [
            { label: "Name it", detail: "Say out loud: is there an ethical side here? Who could be harmed or treated unfairly?" },
            { label: "Rules and duties", detail: "What do the law, the procurement rules, the code of conduct and your faith or values require?" },
            { label: "Consequences", detail: "Who gains and who loses under each option, including people not in the room?" },
            { label: "Swap seats", detail: "The golden rule: how would it look from the rival bidder's, the colleague's or the public's seat?" },
            { label: "Front page", detail: "Would you be comfortable reading it tomorrow, honestly reported? Then decide and write down why." },
          ],
          caption: "The first step does most of the work: it is the antidote to ethical fading.",
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Running the check on a favour request",
          given: md`Illustrative. A cousin asks you to "put in a word" so that his small company is added to the shortlist of firms invited to bid for a ministry maintenance contract. He is competent, and family obligation is real. This kind of request, often called **wasta** (using personal connections to get things done), is common across the region and can range from a harmless introduction to bypassing merit.`,
          steps: [
            { md: md`**Name it:** yes, there is an ethical side. If you influence the shortlist, other qualified firms are treated unequally, and you have a conflict of interest.` },
            { md: md`**Rules and duties:** procurement rules require equal treatment, and codes of conduct generally require you to declare a conflict of interest and step back. Your duty to family is real but does not override your duty as a public official.` },
            { md: md`**Consequences:** your cousin may gain; other firms, the ministry and public trust may lose; you risk your career and reputation if it emerges.` },
            { md: md`**Swap seats:** if you ran a small firm and learnt that a competitor was shortlisted through a relative, how would you see it?` },
            { md: md`**Front page:** "Official's cousin added to tender shortlist" is a headline you would not want.` },
          ],
          result: md`Decline to influence the shortlist, kindly and clearly; declare the relationship if his firm bids; and do help in a way that is fair to everyone: explain how to register as a supplier and where public tenders are announced. You keep the relationship and your integrity.`,
        },
        {
          kind: "question",
          question: {
            id: "pl22-l04-p1",
            type: "mcq",
            prompt: "A colleague proposes calling a payment to an official \"a facilitation fee\" in the project accounts. Which concept does this illustrate most directly?",
            options: ["The golden rule", "Ethical fading through euphemism", "The front-page test", "Virtue ethics"],
            answer: 1,
            explanation: md`Renaming a questionable payment with a neutral label is a classic mechanism of ethical fading: the ethical question disappears behind the euphemism.`,
            concepts: ["pl22.ethical-fading"],
            difficulty: 1,
          },
        },
        { kind: "sources", refs: ["pl22-r10"] },
      ],
    },
    {
      layer: "field",
      title: "Ethics at work, in practice",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common traps",
          md: md`- **"It is a technical decision."** Most ethical failures in organisations were framed that way at the time.
- **The small first step.** The first exception makes the second easier. Ask where the slope leads.
- **Ethics as only the law.** Legal is the floor, not the ceiling; and the law may lag behind a new situation.
- **Moral certainty about others' faith-based views.** Respect that colleagues may reason from religious ethics; look for the shared ground (fairness, honesty, the public interest), which is large.
- **Deciding alone and silently.** Writing down your reasoning, or asking a trusted colleague, is one of the best protections.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Kuwait-specific rules",
          md: md`Kuwait has a national anti-corruption authority (Nazaha) and rules on public procurement and conflicts of interest, and ministries have codes of conduct covering gifts and hospitality. The exact thresholds and procedures (what must be declared, to whom, and within what time) are not given here; check the current code of conduct of your ministry and the procurement rules before relying on any general statement in this lesson.`,
        },
        { kind: "scenario", scenario: "pl22-s1" },
        { kind: "widget", widget: "concept-map", props: { module: "pl22" }, caption: "How the ideas of this module connect." },
        {
          kind: "question",
          question: {
            id: "pl22-l04-p2",
            type: "short",
            prompt: md`Think of a real decision you face at work or in a venture in the next month that has an ethical side (a gift, a hire, a supplier, a test result, a favour). Without naming people, write the five-step check for it (one or two sentences per step) and your decision.`,
            rubric: [
              "The decision is real and specific, with its ethical side named clearly (step 1).",
              "Identifies the relevant rules, duties or values, including any conflict of interest (step 2).",
              "Considers consequences for people not in the room (step 3).",
              "Genuinely takes the perspective of another affected party (step 4).",
              "Applies the front-page test honestly (step 5) and states a decision with a reason.",
            ],
            modelAnswer: md`Illustrative. **Decision:** whether to approve a supplier's request to waive a factory acceptance test to keep the schedule. **1. Name it:** yes: skipping the test shifts risk to the plant's operators and the public budget. **2. Rules:** the contract requires the test; waiving it needs a documented variation approved at the right level. **3. Consequences:** schedule saved now; possible failures later at a much higher cost; the operator bears the risk. **4. Swap seats:** as the operator receiving untested equipment, I would want the test done. **5. Front page:** "Ministry waived safety test to meet deadline" is not a headline I could defend. **Decision:** refuse the waiver; offer to witness the test remotely within a week to limit the delay, and record the reasoning in the project file.`,
            explanation: md`The point is to practise naming the ethical question early and to write the reasoning down, which is the most effective protection against ethical fading.`,
            concepts: ["pl22.ethical-fading", "pl22.front-page-test", "pl22.golden-rule", "pl22.ethical-lenses"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl22-s1",
      title: "The gift during the tender evaluation",
      context: md`Illustrative. You chair the technical evaluation committee for a ministry tender. Evaluation is under way and results are confidential. Two days before Eid, a courier delivers an expensive watch to your office with a card wishing you a blessed Eid from the regional manager of one of the bidders.`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The watch is clearly worth far more than a token gift. Nobody else saw the delivery. What do you do?`,
          choices: [
            { text: "Keep it: it is an Eid gift, a normal courtesy in the region, and it will not affect your scores.", next: "n2a", score: 1, feedback: "Ethical fading by framing: \"a courtesy\" hides a gift from a bidder during evaluation. Even if your scoring is unaffected, the appearance of influence is real and almost certainly against the code of conduct." },
            { text: "Return it with a polite note, and inform your supervisor or the compliance officer in writing, as the code of conduct requires.", next: "n2b", score: 10, feedback: "Clear, respectful and documented. You protect the tender, the bidder and yourself." },
            { text: "Keep it quietly until the evaluation is over, then decide.", next: "n2a", score: 2, feedback: "Delaying does not change the facts; it adds concealment." },
          ],
        },
        n2a: {
          md: md`A week later a colleague mentions that a bidder "looked after" some committee members for Eid. People are beginning to ask questions. What now?`,
          choices: [
            { text: "Disclose the gift now to the compliance officer, return it, and offer to step back from the evaluation if they think it necessary.", score: 6, feedback: "The right correction, late. Disclosure now limits the damage; the earlier you disclose, the better." },
            { text: "Say nothing and hope the questions stop.", score: 0, feedback: "This is the slide that ethical fading predicts: each silence makes the next easier, and the consequences grow." },
          ],
        },
        n2b: {
          md: md`The bidder's regional manager calls, a little offended: "It was only an Eid gift, between friends. In our culture it is rude to return a gift." How do you answer?`,
          choices: [
            { text: "Thank him warmly for the Eid greeting, explain that during an evaluation you cannot accept anything from any bidder, and that this protects his company as much as the ministry.", score: 10, feedback: "Warm, firm and framed around fairness to everyone. You honour the courtesy without accepting the gift." },
            { text: "Apologise and tell him you will take it back after all.", score: 1, feedback: "Social pressure overrides the rule; the problem returns, now with a record of having returned and retaken it." },
            { text: "Tell him bluntly that he tried to bribe you.", score: 4, feedback: "Right decision, poor delivery: accusing him may be unfair and damages a working relationship. State the rule; let compliance judge intent." },
          ],
        },
      },
      concepts: ["pl22.ethical-fading", "pl22.front-page-test", "pl22.ethical-lenses"],
    },
  ],
  quiz: [
    {
      id: "pl22-l04-q1",
      type: "mcq",
      prompt: "\"Which option produces the most good for everyone affected?\" Which ethical lens asks this question?",
      options: ["Duties and rules (Kant)", "Consequences (utilitarianism)", "Character (virtue ethics)", "The golden rule"],
      answer: 1,
      explanation: md`Utilitarianism judges actions by their consequences for the well-being of all affected.`,
      concepts: ["pl22.ethical-lenses"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl22-l04-q2",
      type: "multi",
      prompt: "Which of these are genuine versions of the golden rule from the traditions named? (Select all that apply.)",
      options: [
        "Confucius: what you do not want done to yourself, do not do to others.",
        "Hillel: what is hateful to you, do not do to your fellow.",
        "Hadith: none of you truly believes until he loves for his brother what he loves for himself.",
        "Shaw: do unto others exactly as you would have them do unto you, always.",
      ],
      answer: [0, 1, 2],
      explanation: md`Shaw's line was a joke against the rule: "Their tastes may not be the same."`,
      concepts: ["pl22.golden-rule"],
      difficulty: 1,
    },
    {
      id: "pl22-l04-q3",
      type: "mcq",
      prompt: "When does the golden rule most clearly fail?",
      options: [
        "When the people involved share the same preferences",
        "When the other person's preferences differ from yours",
        "When the decision is small",
        "When it is applied in a religious context",
      ],
      answer: 1,
      explanation: md`It uses your own preferences as the measure. The refinement is to treat others as they would want, within what is right.`,
      concepts: ["pl22.golden-rule"],
      difficulty: 1,
    },
    {
      id: "pl22-l04-q4",
      type: "multi",
      prompt: "Which are mechanisms of ethical fading? (Select all that apply.)",
      options: [
        "Euphemistic labels",
        "Framing a decision as purely technical or business",
        "Small incremental steps",
        "Writing down your reasoning before deciding",
      ],
      answer: [0, 1, 2],
      explanation: md`Writing down your reasoning is a remedy, not a mechanism: it makes the ethical side visible.`,
      concepts: ["pl22.ethical-fading"],
      difficulty: 1,
    },
    {
      id: "pl22-l04-q5",
      type: "mcq",
      prompt: "What is the main limit of the front-page test?",
      options: [
        "It takes too long to apply.",
        "It tests reputation and appearance, not whether an act is actually right.",
        "It only works for journalists.",
        "It contradicts all religious ethics.",
      ],
      answer: 1,
      explanation: md`Some right actions are unpopular and some wrong ones never make the news. It is an alarm, not a verdict.`,
      concepts: ["pl22.front-page-test"],
      difficulty: 2,
    },
    {
      id: "pl22-l04-q6",
      type: "order",
      prompt: "Put the steps of the lesson's ethics check in order.",
      items: [
        "Name the ethical side and who could be harmed",
        "Check the rules, duties and your values",
        "Weigh the consequences for everyone affected",
        "Swap seats with an affected party",
        "Apply the front-page test, decide and record why",
      ],
      explanation: md`Name it first (the antidote to fading), then the three lenses (rules, consequences, the other's seat), then the front-page alarm and a written decision.`,
      concepts: ["pl22.ethical-fading", "pl22.ethical-lenses", "pl22.golden-rule", "pl22.front-page-test"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl22-l04-f1", front: "The three classic ethical lenses", back: "Consequences (utilitarianism), duties and rules (Kant), character (virtue ethics).", concepts: ["pl22.ethical-lenses"] },
    { id: "pl22-l04-f2", front: "What does it mean when the three ethical lenses disagree?", back: "You have found the real dilemma; when they agree, you can act with confidence.", concepts: ["pl22.ethical-lenses"] },
    { id: "pl22-l04-f3", front: "What does maqasid al-sharia mean?", back: "The purposes of Islamic law: protecting essential human goods, as classical jurists such as al-Ghazali summarised them.", concepts: ["pl22.ethical-lenses"] },
    { id: "pl22-l04-f4", front: "The golden rule in Confucius's Analects", back: "What you do not want done to yourself, do not do to others.", concepts: ["pl22.golden-rule"] },
    { id: "pl22-l04-f5", front: "Hillel's summary of the Torah", back: "What is hateful to you, do not do to your fellow; the rest is commentary.", concepts: ["pl22.golden-rule"] },
    { id: "pl22-l04-f6", front: "When does the golden rule fail?", back: "When others' preferences differ from yours (Shaw: \"their tastes may not be the same\").", concepts: ["pl22.golden-rule"] },
    { id: "pl22-l04-f7", front: "Ethical fading (Tenbrunsel and Messick, 2004)", back: "The ethical side of a decision drops out of sight, so decent people do wrong without feeling they chose to.", concepts: ["pl22.ethical-fading"] },
    { id: "pl22-l04-f8", front: "Ford Pinto: what does Dennis Gioia's account illustrate?", back: "Ethical fading: routine recall scripts made a moral decision feel technical.", concepts: ["pl22.ethical-fading"] },
    { id: "pl22-l04-f9", front: "At the ministry, what would ethical fading sound like?", back: "\"It is just a technical clarification\" for changing criteria after bids are opened.", concepts: ["pl22.ethical-fading"] },
    { id: "pl22-l04-f10", front: "The front-page test (Buffett, 1991)", back: "Would you be comfortable seeing this act on tomorrow's front page, written by a critical reporter, read by your family?", concepts: ["pl22.front-page-test"] },
    { id: "pl22-l04-f11", front: "Why is the first step of an ethics check the most important?", back: "Naming the ethical side counters ethical fading; most failures come from not seeing it.", concepts: ["pl22.ethical-fading"] },
  ],
};

export default lesson;
