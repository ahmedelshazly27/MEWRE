import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl24-l03",
  title: "Common law, civil law and Kuwait's mixed system",
  summary:
    "The two great Western legal families: English common law (judges, precedent, juries) and the civil law of codes; how they differ in practice for contracts; mixed systems; and how Kuwait's law combines a civil-law base drawn from Egyptian models, Islamic law in family matters, and the 1962 constitution, with the uncertainties flagged.",
  minutes: 35,
  takeaway:
    "Common law grows from judges' decisions; civil law starts from a written code. Kuwait is a civil-law system on the Egyptian model, with Islamic law governing family matters for Muslims.",
  apply:
    "This week, open one contract you manage and find its governing-law clause. List two clauses (for example delay damages, good faith, or liability after handover) that might work differently under Kuwaiti law than the English-style drafting assumes, and ask your legal department one question about one of them.",
  objectives: [
    "You can explain how common law and civil law differ in their sources, the role of judges and procedure.",
    "You can say why a contract drafted in common-law style may behave differently under a civil-law governing law.",
    "You can describe Kuwait's legal system: its civil-law base, its Islamic family law, its constitution and courts, and what is uncertain.",
    "You can recognise a mixed legal system and give three examples.",
  ],
  concepts: [
    { id: "pl24.common-law", name: "Common law", description: "The legal family that grew from the English royal courts after the twelfth century: law developed case by case by judges, bound by precedent, with adversarial trials; spread through the British Empire.", competency: "pl-society", related: ["pl24.precedent", "pl24.civil-law"] },
    { id: "pl24.civil-law", name: "Civil law", description: "The legal family descended from Roman law and the European codes (France 1804, Germany 1900): the written code is the main source, judges apply it, and scholars' doctrine carries weight. The most widespread legal family.", competency: "pl-society", related: ["pl24.roman-law", "pl24.common-law", "pl24.kuwait-legal-system"] },
    { id: "pl24.precedent", name: "Precedent (stare decisis)", description: "The common-law rule that courts follow earlier decisions of higher courts on the same point of law ('stand by what has been decided'), which makes judge-made law predictable.", competency: "pl-society", related: ["pl24.common-law"] },
    { id: "pl24.mixed-system", name: "Mixed legal system", description: "A legal system that combines elements of two or more families, such as civil and common law (Scotland, South Africa, Louisiana, Quebec) or civil law and Islamic law (Egypt, Kuwait).", competency: "pl-society", related: ["pl24.common-law", "pl24.civil-law", "pl24.kuwait-legal-system"] },
    { id: "pl24.kuwait-legal-system", name: "Kuwait's legal system", description: "A civil-law system based on Egyptian (and so French) models, with codes from about 1960, the 1962 constitution naming sharia as a main source of legislation, and Islamic law governing personal status for Muslims.", competency: "pl-society", related: ["pl24.civil-law", "pl24.mixed-system", "pl24.sharia-fiqh"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Two legal families",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Most international construction and power contracts (FIDIC, PPAs, loan agreements) were drafted by lawyers trained in English common law. Your contracts are usually governed by Kuwaiti law, which belongs to the civil-law family. The same words can mean different things in the two systems, for example on delay damages or good faith. Knowing which family you are in tells you which questions to ask your legal department before you sign, not after the dispute.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "What happened in England after 1066?",
          md: md`In **1066 William, Duke of Normandy** (in northern France) conquered England and became its king. Law in England was then a patchwork of local customs and local courts. After a civil war in the 1140s, **Henry II** (king 1154 to 1189), who also ruled much of western France, rebuilt royal power. He sent royal judges around the country on circuits and let people bring disputes to the king's courts with standard written orders called **writs**. Because these judges applied the same rules everywhere, their law became the law **common** to the whole kingdom. From the late thirteenth century lawyers recorded cases in the **Year Books**, and later in law reports, so judges could look up what had been decided before.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: common law, the law of judges

| | |
|---|---|
| **Statement to memorise** | "In common law, much of the law is made by judges deciding cases, and later courts follow earlier decisions: precedent." |
| **How it works** | A higher court's reasoning on a point of law (the **ratio decidendi**) binds lower courts in later similar cases: **stare decisis** ("stand by what has been decided"). Parliament can override case law with statutes, and today most common-law countries have many statutes, but judges interpret them in the same case-by-case way. |
| **Procedure** | **Adversarial**: each side's lawyers gather and present evidence and cross-examine witnesses; the judge is a referee. Juries survive in serious criminal cases and, in the United States, many civil cases. A separate body of rules called **equity** (from the Lord Chancellor's court) adds remedies such as injunctions. |
| **Where** | England and Wales, and through the British Empire the United States (except partly Louisiana), Canada (except Quebec's private law), Australia, New Zealand, India, Pakistan, Nigeria, Singapore, Hong Kong and others. |
| **Contracts** | Long and detailed, because the law supplies fewer default rules and courts read the words closely. English law has **no general duty of good faith** in commercial contracts. |
| **Say it well** | "Common law is law built up like a reef, case by case: you find the rule by reading what judges decided before." |`,
        },
        {
          kind: "md",
          md: md`### Idea 2: civil law, the law of codes

| | |
|---|---|
| **Statement to memorise** | "In civil law, the starting point is a written code organised by general principles; judges apply it, and scholars explain it." |
| **Origin** | Roman law, preserved by Justinian and taught at Bologna (lesson 1), then national codes: France's **Code civil** (1804), Germany's **BGB** (1900), Switzerland's civil code (1907). |
| **How it works** | Judges reason from the code's articles. Earlier decisions are persuasive, and a supreme court's settled line of cases carries great weight in practice, but in theory precedent does not bind as it does in England. Legal scholars' commentaries (**doctrine**) are influential. |
| **Procedure** | More **inquisitorial**: the judge leads the inquiry and relies heavily on written files and court-appointed experts; no juries in civil cases. |
| **Where** | Continental Europe, Latin America, French- and Portuguese-speaking Africa, Japan (on a German model), and most Arab states, including Egypt and Kuwait. It is the most widespread legal family. |
| **Contracts** | Shorter, because the code supplies default rules: duties of **good faith**, rules on defects, on unforeseen hardship, and on agreed damages. |
| **Non-example** | Having codes does not make a country civil law. California has a "Civil Code" but is a common-law jurisdiction; its courts still decide by precedent. |
| **Say it well** | "A civil lawyer starts with the code and asks which article applies; a common lawyer starts with the cases and asks what was decided before." |`,
        },
        {
          kind: "explain",
          prompt: "Common law has no single code, yet it is considered predictable. Why? And why are common-law contracts usually longer than civil-law ones?",
          answer: md`Precedent makes it predictable: courts follow earlier decisions on the same point, so lawyers can forecast outcomes from the case reports. Contracts are longer because the common law supplies fewer default rules and courts read the words closely, so parties spell everything out. In civil law the code fills gaps (good faith, defects, damages), so a contract can be shorter and still complete.`,
        },
        { kind: "sources", refs: ["pl24-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Kuwait's mixed system",
      blocks: [
        {
          kind: "callout",
          tone: "context",
          title: "Who was al-Sanhuri?",
          md: md`**Abd al-Razzaq al-Sanhuri** (1895 to 1971) was an Egyptian jurist, trained in Cairo and with a doctorate from Lyon in France. Egypt then had French-based codes, introduced from the 1870s under heavy European influence, and Egyptian nationalists wanted a code of their own. Sanhuri drafted the **Egyptian Civil Code** (enacted 1948, in force 1949), which kept the French structure but drew on Islamic fiqh, for example on some contract rules, and listed sharia principles among the sources a judge turns to when no article applies. He then drafted or advised on codes for Iraq, Syria and Libya, and, as is commonly reported, worked on early Kuwaiti legislation around 1960. Through him, much of the Arab world's private law became a civil-law system with Islamic elements.`,
        },
        {
          kind: "md",
          md: md`### Idea 3: mixed legal systems

| | |
|---|---|
| **Statement to memorise** | "Most real systems are mixtures: civil and common law, or civil law and Islamic law, or all three in different areas." |
| **Examples** | **Scotland**, **South Africa**, **Louisiana** and **Quebec** mix civil-law private law with common-law methods. **Egypt** and most Arab states mix civil codes with Islamic family law. In the Gulf, the **Dubai International Financial Centre** (2004) and **Abu Dhabi Global Market** (2015) run common-law courts inside civil-law states for financial business. |
| **Why it happens** | Conquest, colonial rule, borrowing a prestigious model, and keeping one's own law in the areas closest to religion and identity, usually the family. |

### Kuwait's legal system: what is well established

- **Civil-law family.** Kuwait's main codes were enacted from about 1960, drawing heavily on **Egyptian** models and so, indirectly, on French law. Major codes include the **Penal Code (1960)**, the **Civil Code (1980)** and the **Commercial Code (1980)**.
- **The constitution of 11 November 1962** is the supreme law. **Article 2**: "The religion of the State is Islam, and the Islamic Sharia shall be **a** main source of legislation." Note the article: *a* main source, not *the* only one, which leaves room for other sources; there have been political debates over whether to change it to "the main source".
- **Islamic law in family matters.** Marriage, divorce, custody and inheritance for Muslims are governed by a **personal status law** based on fiqh, applied by the ordinary courts, with Ja'fari rules for Shia citizens.
- **Courts.** Ordinary courts in three levels (first instance, appeal, and the **Court of Cassation**, محكمة التمييز), and a **Constitutional Court** that rules on whether laws comply with the constitution.
- **Government lawyers.** The **Fatwa and Legislation Department** (إدارة الفتوى والتشريع) drafts laws, advises ministries and reviews government contracts.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Flagged: details to confirm before you rely on them",
          md: md`- **Law numbers and years** commonly cited: Penal Code Law No. 16 of 1960; Civil Code Decree-Law No. 67 of 1980; Commercial Code Law No. 68 of 1980; Personal Status Law No. 51 of 1984; Constitutional Court established 1973. Check against official texts.
- **Before 1980**, civil obligations in Kuwait are often described as governed in part by the Ottoman Majalla; check how far it applied in practice.
- **Sanhuri's role** in drafting Kuwait's early laws is widely reported but the exact scope varies by source.
- **Article 1 of the Civil Code** tells the judge where to turn when no article applies (custom and Islamic fiqh are among the fallbacks); check the exact order and wording.
- **Personal status:** the law is commonly described as based mainly on the Maliki school; confirm with the current text.
- **Current constitutional situation:** in May 2024 the Amir dissolved the National Assembly and suspended some articles of the constitution for a period of up to four years; during this period laws are issued by Amiri decree-law. Check the current status before describing how laws are made.
- **Article numbers** cited for separation of powers (Article 50) and judicial independence (Article 163) are as commonly quoted; check the official text.`,
        },
        {
          kind: "explain",
          prompt: "Why is Kuwait described as a mixed system rather than simply 'civil law' or simply 'Islamic law'?",
          answer: md`Because different areas of law come from different families. Contracts, commerce, crime and procedure follow civil-law codes modelled on Egypt's, which descend from French and ultimately Roman law. Family matters for Muslims follow a personal status law based on fiqh. Above both sits a written constitution that names sharia as a main source of legislation and sets up a constitutional court. Each area has its own lineage, so the whole is mixed.`,
        },
        {
          kind: "worked",
          mode: "worked",
          title: "Same clause, two legal families: delay damages",
          given: md`An EPC contract drafted in FIDIC style sets delay damages of 0.1 % of the contract price per day, capped at 10 %. The contractor finishes 120 days late, so the cap is reached. The employer's provable loss is much smaller. Compare how the clause is treated if the governing law is English law and if it is a Gulf civil code on the Egyptian model, such as Kuwait's. (Illustrative; this is not legal advice.)`,
          steps: [
            { md: md`**English law:** an agreed damages clause is enforced unless it is a **penalty**, meaning out of all proportion to the employer's legitimate interest in performance (the test set by the UK Supreme Court in 2015). A negotiated 10 % cap between commercial parties is usually enforced in full, even if actual loss is lower.` },
            { md: md`**Gulf civil code (Egyptian model):** the agreed sum (الشرط الجزائي) is valid, but the court may generally **reduce** it if it is grossly exaggerated or if the debtor shows the loss was smaller, and may refuse it if there was no loss. The burden shifts to the contractor to prove this.` },
            { md: md`**What changes for you:** under the civil code, keep records of the actual consequences of delay (extra fuel burned, penalties under the PPA, extra supervision costs), because the contractor may argue the damages are excessive.` },
            { md: md`**What to ask:** which articles of the Kuwaiti Civil Code apply, how the courts have applied them to government contracts, and whether delay "fines" in public contracts are treated differently. Lesson m09-l04 covers the contract side.` },
          ],
          result: md`The words of the clause are the same; their legal effect is not. That is why the governing-law clause is the first thing to read in any contract, and why English-style drafting must be checked against Kuwaiti law.`,
        },
        { kind: "sources", refs: ["pl24-r8", "pl24-r5"] },
        { kind: "xref", to: "m09-l04", note: "Liquidated damages in FIDIC contracts, including the civil-law approach in the Gulf, are covered in Track 0, module m09, lesson 4." },
      ],
    },
    {
      layer: "field",
      title: "Working across legal families",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "What goes wrong",
          md: md`- **Assuming English-law meanings.** "Best endeavours", "consequential loss" and "penalty" have meanings built by English cases; a Kuwaiti court reads the contract through the Civil Code.
- **Calling Kuwait "a sharia system" or "a secular system".** Neither is accurate: it is a civil-law system with Islamic family law and sharia named as a main source of legislation.
- **Treating the constitution as describing current practice without checking.** Since 2024, parts of it are suspended.
- **Thinking codes make judges unimportant.** Interpretation by the Court of Cassation shapes how codes are applied.`,
        },
        { kind: "scenario", scenario: "pl24-s1" },
        {
          kind: "question",
          question: {
            id: "pl24-l03-p1",
            type: "short",
            prompt: md`A visiting consultant from London asks you to explain, in a short email (about 120 to 160 words), what legal system Kuwait has and what that means for the contract you are about to negotiate. Write it, and flag anything you would confirm with the legal department.`,
            rubric: [
              "States that Kuwait is a civil-law system based largely on Egyptian (and so French) models, with written codes.",
              "Mentions the 1962 constitution and Article 2 (sharia a main source of legislation) and Islamic law in family matters.",
              "Draws one concrete contract consequence (agreed damages may be reduced, good faith duties, defects liability).",
              "Flags at least one point to confirm with the legal department or the Fatwa and Legislation Department.",
              "Clear, professional, about 120 to 160 words.",
            ],
            modelAnswer: md`"Dear Mark, a quick orientation before Sunday. Kuwait has a civil-law system: the main source is written codes (the Civil Code and Commercial Code of 1980, among others), modelled largely on Egyptian law, which in turn follows the French tradition. The 1962 constitution makes Islam the state religion and sharia a main source of legislation; Islamic law governs family matters, but our contract will be read under the Civil Code. Practically, two things differ from English law. First, the code implies duties such as good faith, so not everything needs to be spelled out. Second, a court may reduce agreed delay damages it considers grossly excessive, so we should keep evidence of actual delay costs. I will confirm with our legal department the exact articles on agreed damages and defects liability, and whether arbitration needs any approval. Best regards."`,
            explanation: md`A strong answer places Kuwait correctly, gives a practical consequence and shows judgement about what to verify.`,
            concepts: ["pl24.kuwait-legal-system", "pl24.civil-law"],
            difficulty: 2,
          },
        },
      ],
    },
  ],
  scenarios: [
    {
      id: "pl24-s1",
      title: "The governing-law clause",
      context: md`You lead the ministry's side in the early negotiation of a power purchase agreement with a foreign developer for a large solar plant. The developer's lawyer, trained in London, says: "Our lenders need English law and arbitration in London. Kuwaiti law is unknown to them." The ministry's standard is Kuwaiti law. (A training scenario; the real rules are set by the ministry's lawyers and the Fatwa and Legislation Department.)`,
      start: "n1",
      nodes: {
        n1: {
          md: md`The developer's lawyer is waiting for your reaction in the meeting. What do you do first?`,
          choices: [
            { text: "Agree to English law to keep the deal moving.", next: "n3", score: 1, feedback: "You do not have authority to change a government contract's governing law, and you have given away a major point without understanding it." },
            { text: "Refuse flatly: Kuwaiti law, no discussion.", next: "n2", score: 4, feedback: "You protect the ministry's position, but you have not learned what the lenders actually fear, which is what you need to solve." },
            { text: "Note the request, ask what specific risks the lenders see in Kuwaiti law, and say you will take the question to the ministry's legal advisers.", next: "n2", score: 10, feedback: "Right: separate the position (English law) from the interest (predictability for lenders), and route the legal question to those with authority." },
          ],
        },
        n2: {
          md: md`The lawyer explains: the lenders worry that a Kuwaiti court could reduce the delay damages and termination payments they rely on, and that court cases may take a long time. What do you propose to take back to your legal team?`,
          choices: [
            { text: "Ask the legal team whether the contract can stay under Kuwaiti law while drafting the key payment clauses carefully, and whether arbitration (and where) is permitted for this kind of contract.", score: 10, feedback: "This addresses the real concerns within the rules: governing law, drafting of the clauses that matter, and the forum for disputes, all decided by the people with authority." },
            { text: "Promise the developer that Kuwaiti courts never reduce agreed damages.", score: 0, feedback: "Inaccurate: Gulf civil codes generally allow courts to reduce grossly excessive agreed damages. A false assurance can cost the ministry later." },
            { text: "Suggest that the developer simply prices the legal risk into the tariff.", score: 4, feedback: "Sometimes the outcome, but as a first move it raises the tariff for every citizen without testing cheaper ways to reduce the risk." },
          ],
        },
        n3: {
          md: md`Your legal department later tells you that the change needs approvals you did not have. How do you recover?`,
          choices: [
            { text: "Tell the developer promptly that your earlier agreement was subject to legal approval, explain the process, and restart the discussion on the lenders' specific concerns.", score: 7, feedback: "The honest correction limits the damage and moves the discussion back to interests." },
            { text: "Say nothing and hope the issue does not come up again.", score: 0, feedback: "It will come up at signing, at the worst moment, and your credibility will suffer more." },
          ],
        },
      },
      concepts: ["pl24.kuwait-legal-system", "pl24.common-law", "pl24.civil-law"],
    },
  ],
  quiz: [
    {
      id: "pl24-l03-q1",
      type: "mcq",
      prompt: "What does stare decisis mean in a common-law system?",
      options: [
        "Judges must apply the code's articles literally.",
        "Courts follow earlier decisions of higher courts on the same point of law.",
        "Juries decide all cases.",
        "Statutes can never change judge-made law.",
      ],
      answer: 1,
      explanation: md`"Stand by what has been decided": binding precedent. Parliament can still override case law by statute.`,
      concepts: ["pl24.precedent", "pl24.common-law"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl24-l03-q2",
      type: "multi",
      prompt: "Which features are typical of the civil-law family? (Select all that apply.)",
      options: [
        "A written code as the main source of law",
        "Judges who lead the inquiry and rely on written files",
        "Juries in most civil cases",
        "Influential commentaries by legal scholars",
        "Strictly binding precedent of the English kind",
      ],
      answer: [0, 1, 3],
      explanation: md`Civil cases have no juries in civil-law countries, and precedent is persuasive (often very influential) rather than formally binding.`,
      concepts: ["pl24.civil-law"],
      difficulty: 1,
    },
    {
      id: "pl24-l03-q3",
      type: "mcq",
      prompt: "Article 2 of Kuwait's 1962 constitution says the Islamic sharia is...",
      options: ["the only source of legislation", "a main source of legislation", "not a source of legislation", "the source of criminal law only"],
      answer: 1,
      explanation: md`"A main source", which allows other sources too. There have been political debates over changing it to "the main source".`,
      concepts: ["pl24.kuwait-legal-system"],
      difficulty: 1,
    },
    {
      id: "pl24-l03-q4",
      type: "mcq",
      prompt: "Which of these is a mixed legal system combining civil-law private law with common-law methods?",
      options: ["France", "England", "Scotland", "Germany"],
      answer: 2,
      explanation: md`Scotland (like South Africa, Louisiana and Quebec) has a civil-law heritage in private law within a common-law environment.`,
      concepts: ["pl24.mixed-system"],
      difficulty: 2,
    },
    {
      id: "pl24-l03-q5",
      type: "order",
      prompt: "Order these steps in the lineage of Kuwait's Civil Code, earliest first.",
      items: [
        "Roman law compiled under Justinian",
        "Napoleon's Code civil",
        "French-based codes introduced in Egypt",
        "Sanhuri's Egyptian Civil Code",
        "Kuwait's Civil Code",
      ],
      explanation: md`530s; 1804; from the 1870s; 1948; 1980.`,
      concepts: ["pl24.civil-law", "pl24.kuwait-legal-system"],
      difficulty: 2,
    },
    {
      id: "pl24-l03-q6",
      type: "decision",
      prompt: md`A contractor's lawyer tells you: "The 10 % delay damages are agreed, so the amount is untouchable." The contract is governed by Kuwaiti law. Your best response?`,
      options: [
        { text: "Accept it: agreed is agreed.", score: 0.2, feedback: "That is closer to the English-law position; under Gulf civil codes a court may reduce grossly excessive agreed damages." },
        { text: "Note that under civil codes on the Egyptian model a court may reduce agreed damages in some cases, keep evidence of actual delay costs, and ask the legal department for the applicable articles.", score: 1, feedback: "Accurate and practical, with the right verification." },
        { text: "Say the clause is void because Kuwait does not recognise agreed damages.", score: 0, feedback: "Wrong: the agreed-damages clause is valid; the question is only whether a court may adjust it." },
      ],
      explanation: md`Under the Egyptian-model codes the clause is valid but adjustable; the employer's evidence of loss matters.`,
      concepts: ["pl24.civil-law", "pl24.kuwait-legal-system"],
      difficulty: 3,
    },
  ],
  flashcards: [
    { id: "pl24-l03-f1", front: "Common law vs civil law: the main source of law in each", back: "Common law: judges' decisions (precedent). Civil law: a written code.", concepts: ["pl24.common-law", "pl24.civil-law"] },
    { id: "pl24-l03-f2", front: "What is stare decisis?", back: "The common-law rule that courts follow earlier decisions of higher courts on the same point of law.", concepts: ["pl24.precedent"] },
    { id: "pl24-l03-f3", front: "Why is English common law called 'common'?", back: "Henry II's royal judges applied the same rules across England, replacing local customs (12th century).", concepts: ["pl24.common-law"] },
    { id: "pl24-l03-f4", front: "Adversarial vs inquisitorial procedure", back: "Adversarial (common law): the parties lead the evidence, the judge referees. Inquisitorial (civil law): the judge leads the inquiry.", concepts: ["pl24.common-law", "pl24.civil-law"] },
    { id: "pl24-l03-f5", front: "Why are common-law contracts usually longer than civil-law ones?", back: "Common law supplies fewer default rules, so parties spell everything out; civil codes fill the gaps.", concepts: ["pl24.common-law", "pl24.civil-law"] },
    { id: "pl24-l03-f6", front: "Which legal family is Kuwait in, and on whose model?", back: "Civil law, largely on Egyptian models (and so indirectly French).", concepts: ["pl24.kuwait-legal-system"] },
    { id: "pl24-l03-f7", front: "Kuwait constitution, Article 2: what does it say about sharia?", back: "Islam is the state religion and the Islamic sharia is 'a main source' of legislation.", concepts: ["pl24.kuwait-legal-system"] },
    { id: "pl24-l03-f8", front: "In Kuwait, which area of law is closest to Islamic fiqh?", back: "Personal status (marriage, divorce, custody, inheritance) for Muslims.", concepts: ["pl24.kuwait-legal-system"] },
    { id: "pl24-l03-f9", front: "Who was Abd al-Razzaq al-Sanhuri?", back: "Egyptian jurist (1895 to 1971) who drafted Egypt's 1948 Civil Code, the model for many Arab codes.", concepts: ["pl24.civil-law"] },
    { id: "pl24-l03-f10", front: "Give three examples of mixed legal systems.", back: "Scotland, South Africa, Louisiana (also Quebec, Egypt, Kuwait).", concepts: ["pl24.mixed-system"] },
    { id: "pl24-l03-f11", front: "Under Kuwaiti law, why keep records of actual delay costs on a project?", back: "Civil codes on the Egyptian model let courts reduce grossly excessive agreed damages; evidence of real loss defends the amount.", concepts: ["pl24.kuwait-legal-system", "pl24.civil-law"] },
  ],
};

export default lesson;
