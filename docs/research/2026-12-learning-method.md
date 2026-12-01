# The Learning Method: evidence-based design for a personal self-study academy

Research date: December 2026. Audience: one busy adult learner (engineer, ministry project manager, founder) who builds courses but struggles to follow through. Purpose: decide how the academy should teach, schedule, remind and hold him to account.

How to read the evidence labels:

- **High**: several meta-analyses or many controlled studies across materials and populations, including delayed tests.
- **Moderate**: good experimental support but narrower (mostly lab, mostly students, or one or two meta-analyses with large heterogeneity).
- **Low**: plausible, popular, or supported by single studies, practitioner reports or company blogs.

Effect sizes are given as Cohen's d or Hedges' g where available. As a rough guide, 0.2 is small, 0.5 medium, 0.8 large. Lab effects on undergraduates are typically larger than what a busy adult will see at home, so treat every number as an upper bound.

---

## 1. Executive summary: the 10 highest-leverage principles

1. **Retrieve, do not reread (High).** Practice testing is one of only two techniques rated "high utility" by Dunlosky et al. (2013). Meta-analyses put the testing effect at roughly g = 0.50 (Rowland 2014) to g = 0.70 (Adesope et al. 2017, as reported in secondary reviews). In Roediger and Karpicke (2006), repeated testing beat restudying at one week (about 61% vs 40% recall per the university press release), even though restudying won at five minutes and made students feel more confident. Every lesson should end, and every session should begin, with recall.

2. **Space it out (High).** Distributed practice is Dunlosky's other "high utility" technique. Cepeda et al. (2008, over 1,350 participants) found the optimal gap between study sessions grows with how long you want to remember: roughly 20 to 40% of the retention interval for a one-week test, falling to about 5 to 10% for a one-year test. Software scheduling (FSRS) automates this.

3. **Mix problem types once basics are in place (Moderate to High).** Interleaving has an overall g = 0.42 (Brunmair and Richter 2019, 59 studies), larger for similar-looking categories and complex material, but it reverses for word lists (g = -0.39). A classroom RCT in maths found d = 0.83 on a surprise delayed test (Rohrer et al. 2020). Use it for quantitative and diagnostic skills, not vocabulary.

4. **Explain it to yourself (Moderate).** Self-explanation prompts produce g = 0.55 (Bisra et al. 2018, 64 reports). Elaborative interrogation ("why is this true?") is rated moderate utility by Dunlosky. This is the core of the "Feynman technique", which is a useful label but not itself a researched method.

5. **Novices need worked examples, experts need problems (Moderate to High).** Cognitive load theory's worked-example effect is robust for novices, and the expertise reversal effect (Kalyuga et al. 2003; Kalyuga 2007) shows the same scaffolding becomes a drag as competence grows. The academy should fade support as accuracy rises.

6. **Your feelings of learning are unreliable (High).** In Kornell and Bjork (2008), over 80% of participants rated massed study as equal or better than spaced study, while only about 15% actually did better with massing. Fluency feels like learning. The app must show *delayed* test results, not "time spent" or "lessons completed", as the measure of progress.

7. **Plan the when, where and how (High for initiation).** Implementation intentions ("If it is 06:30 and I have made coffee, then I open today's review") have a medium-to-large effect on goal attainment, d = 0.65 across 94 tests (Gollwitzer and Sheeran 2006), though effects are smaller in some later domain-specific meta-analyses.

8. **Monitor progress, ideally physically recorded and visible to someone (High).** Prompting people to monitor goal progress raises attainment by d = 0.40 (Harkin et al. 2016, 138 studies, N = 19,951), and the effect is larger when progress is physically recorded or reported to others.

9. **Make lapses cheap and recovery rewarded (Moderate).** Goals with a costly "emergency reserve" are preferred and achieved more often than rigid goals (Sharif and Shu 2017). In the largest exercise megastudy (Milkman et al. 2021, 61,293 gym members, 54 interventions), the best arm paid a tiny bonus for returning after a missed workout. Habits took an average of 66 days to plateau, with huge variation (18 to a projected 254), and a single missed day does not derail habit formation (Lally et al. 2010). Design streaks with freezes and a "never miss twice" rule.

10. **Pre-commit against your own distraction (Moderate).** In a Stanford statistics MOOC RCT (Patterson 2018, n = 657), a self-set commitment device limiting distracting websites raised course completion by 11 percentage points (about 40%) and performance by 0.29 SD, while plain reminders and distraction blocking did not significantly help. Reminders alone are weak; commitments you set yourself, with a consequence, are stronger.

A cross-cutting warning on motivation: "grit" adds little beyond conscientiousness (Credé et al. 2017, grit to academic performance r ≈ 0.18), and the popular "ego depletion" story of willpower as a draining tank has replicated poorly. Do not design around heroic willpower. Design the environment, the schedule and the size of the daily task.

---

## 2. Retention: techniques ranked by evidence

### 2.1 High evidence

**Retrieval practice (testing effect).**
*How it works:* Pulling information out of memory strengthens and reorganises it more than putting it in again. Effortful, generative recall (free recall, short answer) beats recognition (multiple choice), according to Dunlosky et al.'s review. Feedback after the attempt matters, especially when the attempt fails.
*Evidence:* Dunlosky et al. (2013) high utility; Rowland (2014) g ≈ 0.50; Adesope et al. (2017) reported as g ≈ 0.70 in a PMC review (I could not confirm the exact figure from the original). Roediger and Karpicke (2006) shows the classic crossover: restudy wins at five minutes, testing wins at two days and one week.
*In the app:* (a) Every lesson section is followed by a free-recall box ("Write what you remember about X, without looking") graded by the AI tutor against the source. (b) Cards default to typed or spoken answers for important items, with multiple choice reserved for discrimination tasks. (c) Always show the correct answer and a one-line explanation after each attempt. (d) Brain-dump at the start of each session: "List the three ideas from yesterday."

**Distributed practice (spacing).**
*How it works:* Letting some forgetting occur before review makes the review more effortful and more durable (one of Bjork's "desirable difficulties").
*Evidence:* Dunlosky high utility; Cepeda et al. (2008) temporal ridgeline. Gwern's long literature review (gwern.net/spaced-repetition) is a good secondary synthesis.
*In the app:* Use FSRS rather than a home-made SM-2 variant. FSRS is open source, ships in Anki since version 23.10, and is benchmarked publicly against other algorithms (open-spaced-repetition/srs-benchmark). Expose one setting, *desired retention*, defaulting to 0.90; the FSRS documentation notes higher targets cost disproportionately more reviews. For lesson material (not cards), schedule a short re-quiz at about 1 day, 1 week and 1 month after the lesson.

**Avoiding the low-utility trap (rereading, highlighting, summarising).**
Dunlosky et al. rated rereading, highlighting, summarisation, the keyword mnemonic and imagery for text as *low* utility. This is the single most important "what not to do": the app should never offer a "reread lesson" button as the main action after a lesson. Offer "test me on this lesson" instead, with the text available only after the attempt.

### 2.2 Moderate evidence

**Interleaving.**
*How it works:* Mixing problem types forces you to choose the method, not just execute it. It helps discrimination between similar categories.
*Evidence:* Brunmair and Richter (2019) g = 0.42 overall, large heterogeneity (I² ≈ 77% per a later review), negative for word lists, caution for expository text. Rohrer et al. (2020) d = 0.83 in 54 maths classes (meets What Works Clearinghouse standards). Kornell and Bjork (2008) found interleaving helped learn painters' styles.
*In the app:* After a topic has had two or three blocked practice sessions, its problems enter a mixed pool. Weekly "mixed problem set" draws from all topics in the course. Do not interleave vocabulary or definitions.

**Self-explanation and elaborative interrogation.**
*How it works:* Generating explanations connects new facts to prior knowledge and exposes gaps. Chi et al. (1994) found that simply prompting eighth-graders to self-explain each line of a circulatory-system text improved deep understanding; "high explainers" gained most.
*Evidence:* Bisra et al. (2018) g = 0.55; Dunlosky moderate utility for both techniques. Pressley's elaborative interrogation work (1987 onwards) is summarised in Dunlosky; I did not verify the primary papers.
*In the app:* "Why?" and "How does this connect to X?" prompts embedded in lessons; the AI tutor asks the learner to explain a worked example step by step and only then shows the author's explanation. This is the Feynman technique (explain in plain words, find the gap, go back to the source) operationalised.

**Worked examples and faded guidance (cognitive load theory).**
*How it works:* Working memory is narrow. Novices solving problems from scratch waste capacity on search; studying worked solutions frees it to build schemas. As knowledge grows the examples become redundant and problem solving becomes superior (expertise reversal).
*Evidence:* Sweller's worked-example effect; Kalyuga et al. (2003), Kalyuga (2007). Note that many CLT studies rely on self-reported load measures.
*In the app:* Example-problem pairs (one worked, one to solve), then completion problems (partly worked), then full problems. Fade automatically when the learner gets two or three consecutive correct.

**Pretesting (errorful generation).**
*How it works:* Attempting questions before the lesson, even when wrong, primes attention and improves processing of the answer.
*Evidence:* A 2023 Educational Psychology Review synthesis says pre-questions "often" enhance learning, with variable size; no dedicated modern meta-analysis found.
*In the app:* Each lesson opens with three quick questions the learner probably cannot answer yet. Not scored.

**Multimedia design (Mayer).**
*Evidence:* Mayer reports large median effects for coherence (d ≈ 0.86, remove extraneous material), signalling (≈ 0.70) and segmenting (≈ 0.67 to 0.77). However, a broader meta-analysis by Mayer's group found an overall g = 0.37 with effects declining over time, so the headline medians overstate typical gains.
*In the app:* No decorative images or background music; diagrams placed next to the text that explains them; short user-paced segments with a "continue" button; bold or numbered signals for key steps.

**Sleep.**
*Evidence:* Berres and Erdfelder (2021, Psychological Bulletin) find a robust moderate sleep benefit for episodic memory; sleep deprivation after learning has a smaller effect (g ≈ 0.28, Newbury et al. 2021).
*In the app:* Suggest a short evening review of the day's new cards when convenient, and never nudge study after a set bedtime. Treat sleep as a study input in the weekly review.

**Narrative.**
*Evidence:* Mar et al. (2021), 150 effect sizes, over 33,000 participants: narrative texts are better remembered and understood than expository texts. The authors explicitly warn against forcing all information into story form.
*In the app:* Use story for history, case studies and the "origin" of a law or model; keep definitions and procedures expository.

### 2.3 Low or mixed evidence

- **Method of loci and memory-athlete techniques (Moderate for lists, Low for understanding).** Dresler et al. (2017, Neuron): 40 thirty-minute sessions over six weeks of loci training improved word-list recall in novices and shifted brain connectivity towards that of memory athletes; working-memory training did not. Useful for ordered lists (e.g., the stages of a process, a sequence of dynasties), not for understanding. Optional module only.
- **Handwriting versus typing notes (Low).** The famous Mueller and Oppenheimer (2014) laptop result did not replicate in Urry et al. (2021) or in their mini meta-analysis of eight studies. Choose the medium for convenience; what matters is generative processing and later retrieval.
- **Learning styles (no support).** Not reviewed in depth here, but there is no good evidence that matching modality to "style" helps. Ignore it.
- **Focused vs diffuse mode (Oakley).** Useful metaphor for alternating effort and rest, popular course, but it is a teaching frame rather than a tested intervention.
- **Pomodoro (Low to Moderate).** Small studies (e.g., 87 students, 2023) suggest fixed breaks reduce fatigue and distractedness compared with self-chosen breaks, without changing task completion; a 2025 follow-up found mixed results. Use 25/5 as a default unit for its practical value (it makes starting easy), not for magic.

---

## 3. Motivation and discipline

### 3.1 What the evidence says works for self-directed adults

**The problem is mostly procrastination, not ignorance of technique.** Steel's (2007) meta-analysis (691 correlations) found the strongest, most consistent predictors of procrastination are task aversiveness, delay until reward, low self-efficacy, impulsiveness and distractibility. Temporal Motivation Theory summarises this as motivation ≈ (expectancy × value) / (impulsiveness × delay). Each term is an app design lever:

- *Raise expectancy*: small, achievable daily tasks; visible evidence of retention ("you recalled 87% of last month's cards").
- *Raise value*: tie each course to a real project or decision at work.
- *Cut delay*: immediate feedback, a visible end to each session.
- *Cut impulsiveness*: remove distractions, pre-commit.

**Self-determination theory** (Ryan and Deci 2000): motivation is sustained when three needs are met, autonomy, competence and relatedness. For this learner, autonomy means choosing his own courses and schedule (he already does); competence means clear mastery signals; relatedness is the weakest link for a solo learner and is where accountability partners fit.

**Implementation intentions** (d = 0.65, Gollwitzer and Sheeran 2006). Cheap, well replicated for starting behaviours. Make the user write one at onboarding and at each weekly review.

**Habit formation** (Lally et al. 2010). Average 66 days to plateau, range 18 to a projected 254; about half of participants had not reached high automaticity by 84 days; one missed day did not matter, but inconsistency did. A stable cue (same time, same place, after an existing routine) is the ingredient. Fogg's "tiny habits" and Clear's "habit stacking" are practitioner restatements of cue-anchoring and small starting size; the underlying idea is evidence-based, the specific books are not themselves trials.

**Progress monitoring** (d = 0.40, Harkin et al. 2016), stronger when recorded and shared. Monitor *outcomes* (retention, problems solved) not just *behaviour* (minutes): the APA summary of Harkin notes monitoring behaviour moved behaviour, monitoring outcomes moved outcomes.

**Commitment devices.** Patterson (2018) MOOC RCT is the closest analogue to this academy and the strongest result. Giné, Karlan and Zinman (2010) found a self-funded smoking commitment contract raised verified quitting by 3.3 to 5.8 percentage points at six months, persisting at twelve, but only 11% of those offered signed up, and Karlan co-founded stickK (conflict of interest worth noting). No independent trial of Beeminder itself was found. Evidence is suggestive, strongest for people who already care about the goal, which describes this learner.

**Fresh starts** (Dai, Milkman and Riis 2014, 2015). Goal pursuit spikes after temporal landmarks (Mondays, months, birthdays, start of a semester); framing a date as a new beginning causally increased goal initiation. Use them to restart after a lapse.

**Temptation bundling** (Milkman, Minson and Volpp 2014). Restricting a tempting audiobook to the gym raised visits, though the effect faded after a holiday break; 61% of participants then paid to keep the restriction. Practical version: a favourite coffee, podcast or music only during study blocks.

**Slack with a cost** (Sharif and Shu 2017). Challenging goal plus a small, costly emergency reserve beats both easy and rigid goals.

**Recovery bonuses** (Milkman et al. 2021 megastudy). The top intervention rewarded returning after a miss. Note the paper's other lesson: experts could not predict which nudges would work, so the app should A/B test its own nudges on one user over time (simple alternation by week is enough).

### 3.2 What does not work, or is overrated (myths)

- **"Just find more willpower" / grit.** Grit is largely conscientiousness relabelled and predicts academic performance only modestly (Credé et al. 2017). Character is not a design strategy.
- **"Announce your goals publicly."** Gollwitzer et al. (2009): announcing *identity* goals ("I am going to become a historian") gave a premature sense of completeness and reduced effort among committed people. Distinguish this from *reporting progress* to someone (Harkin: helpful). Share numbers, not aspirations.
- **"21 days to form a habit."** Unfounded (Lally et al.; UCL commentary).
- **Rigid all-or-nothing streaks.** Loss aversion makes streaks motivating, but a broken long streak can trigger an "abstinence violation" collapse. Duolingo's own data show small but real gains from flexibility: allowing two freezes raised daily actives by 0.38%; a streak animation raised day-7 retention of new users by 1.7%. These are company-blog figures with commercial interest and no independent replication, and "users with 7-day streaks are 3.6× more likely to finish" is correlational.
- **Reminders alone.** In Patterson (2018), on-screen reminders were indistinguishable from control. Reminders work best when they carry a pre-made plan and a tiny first step.
- **Gamification as decoration.** Sailer and Homner (2020): small effects on cognitive (g = 0.49), motivational (g = 0.36) and behavioural outcomes; only the cognitive effect held in rigorous studies. Points and badges are weak; game fiction and social interaction moderated behavioural effects. For an adult professional, mastery evidence is a better reward than badges.
- **The collector's fallacy.** Christian Tietze (zettelkasten.de): "to know about something isn't the same as knowing something." Saving articles, buying courses and building lesson libraries feel productive and are not learning. Matuschak's note "Collecting material feels more useful than it usually is" makes the same point. This is the central risk for this learner (see section 6.9).

### 3.3 Mechanisms to build into the app

| Mechanism | Evidence | Concrete design |
|---|---|---|
| Daily minimum | Habit research (cue, small size), TMT | "Minimum viable session" = due cards, capped at 10 minutes. Counts as a full day for the streak. |
| Implementation intention | d = 0.65 | Onboarding form: "When [time] and [after cue], I will [open the app at place]." Shown in every reminder. |
| Commitment device | Patterson 2018; Giné et al. 2010 | Optional weekly stake: user pledges an amount to a charity (or an anti-charity) via stickK/Beeminder or a manual partner; also self-set limits on distracting sites during study blocks. |
| Streak with freezes | Sharif & Shu; Lally; Duolingo blog | Weekly streak (5 of 7 days) rather than a daily one, with 2 freezes earned by completing extra sessions. Freezes are scarce, so using one has a cost. |
| Never miss twice | Milkman 2021 recovery bonus | After a missed day, the next session is shortened and explicitly celebrated as a "return". |
| Fresh start | Dai et al. 2014, 2015 | After a lapse of 3+ days, offer a restart on the next Monday or 1st of the month, with review debt compressed (see 6.4). |
| Progress visibility | Harkin 2016 | Dashboard shows retention rate, cards mature, problems solved, and a calendar heat map. Weekly summary emailed. |
| Social accountability | Harkin (public reporting); SDT relatedness | Weekly auto-generated progress message the user forwards to one chosen person; optional shared dashboard link. Report numbers, not intentions. |
| Reminders | Weak alone | Fire at the planned time, contain the implementation intention and the first action ("12 cards due, about 6 minutes"). |
| Temptation bundling | Milkman 2014 | User names a "study-only" pleasure at onboarding; reminder text mentions it. |

---

## 4. How top learners and experts do it

These are practices with sources; most are practitioner accounts rather than trials, but they converge on the same mechanisms as the lab research.

- **Deliberate practice, properly understood.** Ericsson et al. (1993) defined deliberate practice as effortful, goal-directed practice on specific weaknesses with feedback, usually designed by a teacher. Macnamara et al. (2014) found it explained about 12% of performance variance overall: 26% in games, 21% music, 18% sport, 4% education, under 1% in professions. Ericsson (2020) replied that they used too broad a definition. Honest reading: targeted practice with feedback matters a lot in well-defined domains with clear right answers; in messy professional domains, practice hours alone predict little. So for business skills, the academy must create the feedback (rubrics, AI critique, real outcomes), not just log hours.
- **Ultralearning (Scott Young).** Practitioner framework: metalearning (map the subject first), focus, *directness* (learn by doing the target task), *drill* (isolate the weakest sub-skill), *retrieval*, *feedback*, retention, intuition, experimentation. "Direct, drill, direct" is a good lesson loop for practical skills. Evidence: anecdotal (his MIT challenge), but each principle maps onto research above.
- **Learning How to Learn (Oakley and Sejnowski).** Alternate focused effort and rest; build "chunks" via recall and practice; Pomodoro to start; sleep for consolidation. Very widely taken course; useful framing.
- **Make It Stick (Brown, Roediger, McDaniel 2014).** Popular synthesis of the retrieval, spacing, interleaving and generation research by two of its leading researchers. The best single book to hand someone.
- **Mnemonic medium (Matuschak and Nielsen).** Quantum Country embedded spaced-repetition prompts inside an essay so that reading and remembering are one act ("memory becomes a choice"). Matuschak's prompt-writing guide: prompts are *tasks for your future self*; they must be focused, precise, consistent ("light the same bulbs"), tractable and effortful. Directly applicable to this app.
- **Wozniak's 20 rules (SuperMemo).** Key rules: do not learn what you do not understand; learn before you memorise (overall picture first); the minimum information principle (one fact per item); cloze deletion; avoid sets and enumerations; combat interference; use context cues; redundancy is fine.
- **Gwern.** Uses spaced repetition broadly, but argues it is best for material you are confident you will need for years; the cost of maintaining a card is real.
- **Feynman.** Attributed practice of explaining ideas in simple language and keeping notebooks of "things I don't know". The research analogue is self-explanation (g = 0.55).
- **Memory athletes.** Use the method of loci and heavy practice; Dresler shows novices can acquire it in about 20 hours, but gains are for arbitrary lists. Experts in real domains remember via *structured knowledge* (chunks), not tricks.
- **Munger and Parrish on reading.** Munger's "latticework of mental models": learn the big ideas from many disciplines and hang experience on them. Parrish (Farnam Street) advises focusing on slow-changing foundational knowledge and writing about what you read. Evidence: anecdotal; mechanism is elaboration and transfer.
- **Zettelkasten / Forte.** Tietze's point stands: process notes into your own words, or you have only collected. Tiago Forte's "Building a Second Brain" is a capture-and-organise system; useful for project work but it can reinforce the collector's fallacy if capture is not followed by retrieval. Use sparingly.

Common pattern across all of them: (1) understand first, (2) produce something from memory, (3) get feedback, (4) revisit on a schedule, (5) apply it to a real problem.

---

## 5. Subject-specific methods

Wozniak's rule 1 applies everywhere: do not make cards for things you do not understand. Below, "core loop" is what each study session cycles through.

### 5a. Conceptual ideas: laws, mental models, philosophy, frameworks

*Core loop:* read short explanation → self-explain in own words → generate an example from your own life/work → identify a non-example → cards → apply in a weekly "decision journal" entry.

*Best card types:*
- Definition in own words (typed answer, AI-graded for meaning, not wording).
- "Give an example from your work of X" (open-ended, AI-graded, regenerated each time to avoid rote).
- Discrimination: "Is this situation an example of second-order effects or of incentives-caused bias? Why?" (interleaved across models; here interleaving pays off because the categories are confusable).
- Boundary: "When does this law fail?" "What is the strongest objection?"
- Connection: "How does Goodhart's law relate to incentive design?"

*Lesson contents:* the idea in one sentence; where it came from (person, problem, short story); 2 worked examples (one canonical, one from his domain: ministry projects, startups, engineering); 1 non-example; limits and critics; 3 to 6 cards; one "apply it this week" task.

### 5b. History and stories

*Core loop:* context first (map, timeline, the "world before") → narrative with causes and actors → retrieval of the causal chain → place on master timeline → compare with another period.

The narrative advantage (Mar et al. 2021) and Wozniak's "overall picture first" both point to context before detail. Dates matter less than *sequence and causation*.

*Best card types:*
- Causal: "Why did X lead to Y?" "What were two causes of Z?"
- Sequence: "What came first, A or B?" (use relative ordering, not exact dates, except for 10 to 20 anchor dates per course).
- Counterfactual: "What would likely have changed if X had not happened?"
- Person-decision: "What did [actor] decide at [moment], and what were the alternatives?"
- Map/image occlusion for geography.
- Avoid enumerations ("list the 7 causes"); split them per Wozniak.

*Lesson contents:* where and when (map plus a band on the master timeline); the situation before; the story (500 to 1,200 words, with named people and stakes); the causal chain as a simple diagram; one primary-source extract; "so what" for today; cards. Optionally a memory palace for an ordered sequence (e.g., the caliphates or the stages of a war).

### 5c. Quantitative and engineering

*Core loop:* concept explanation → worked example → paired practice problem → faded completion problems → full problems → interleaved mixed set → spaced re-solve of old problems.

*Best card types:*
- Procedural problem cards whose numbers are regenerated each time (so the learner retrieves the method, not the answer).
- "Which method applies?" classification cards across topics (interleaving's main payoff, Rohrer).
- Derivation steps: "What is the next step after...?" (cloze on a derivation).
- Units and sanity checks: "What order of magnitude should this be?"
- Formulas only after they have been derived or understood, with a "when does it apply" companion card.

*Lesson contents:* motivating problem; intuition (diagram); formal statement; 2 worked examples with self-explanation prompts at each step; 3 to 5 problems with immediate step-level feedback from the AI tutor; a "common errors" section; 1 problem saved to the interleaved pool. Fade worked examples as accuracy rises (expertise reversal).

### 5d. Practical, professional and business skills

These are performance skills: negotiation, writing a board memo, financial modelling, hiring, stakeholder management. Knowledge cards help a little; practice with feedback helps a lot. Macnamara's finding that practice hours alone explain little in professions means feedback quality is what matters.

*Core loop (direct, drill, direct):* study a short principle and a worked case → attempt a realistic task (scenario, role-play with the AI tutor, real deliverable) → get rubric-based feedback → drill the weakest sub-skill → redo → apply at work within 7 days and log the result.

*Best card types:*
- Scenario judgement: "A minister's office asks for the project to be delivered three months early. What are your first three questions?" (open, AI-graded against a rubric).
- Checklist recall: "What are the five sections of a decision memo?" (only for checklists actually used).
- Case retrieval: "What happened in [case] and what was the key lesson?"
- Self-explanation of an expert artefact: "Why does this term sheet include X?"

*Lesson contents:* the principle (short); an expert example (annotated); a non-expert example with errors to spot; a simulation or task; a rubric; the "use it at work this week" assignment with a reflection prompt afterwards. Measure through artefacts produced and real outcomes, not quiz scores.

### 5e. Languages and spoken skills (brief)

Comprehensible input plus spaced vocabulary plus speaking practice with feedback. Cards: audio-first, sentence-level cloze, production (L1 to L2) as well as recognition. Do *not* interleave vocabulary lists (Brunmair and Richter found negative effects for words). The AI tutor can run short spoken conversations and correct errors. Daily frequency matters more than session length.

---

## 6. Design spec for the academy

### 6.1 Daily session structure (default 25 minutes; minimum 10)

| Order | Block | Minutes | Rationale |
|---|---|---|---|
| 1 | Warm-up brain dump: "What do you remember from last session?" (typed, 3 bullet points) | 2 | Retrieval; activates context |
| 2 | Due reviews (FSRS cards, mixed across courses) | 8 to 10 | Spacing + retrieval; protects existing knowledge first |
| 3 | New material: one lesson segment (pretest → content → self-explanation) | 8 to 10 | Small segments (segmenting principle) |
| 4 | End-of-lesson recall and 3 to 6 new cards | 3 | Testing effect; cards created while understanding is fresh |
| 5 | Log one sentence: "Tomorrow I will start with..." | 1 | Implementation intention for tomorrow; lowers the cost of starting |

Minimum viable session (bad days): blocks 2 and 5 only, capped at 10 minutes. It counts as a full day. Long session (weekend): add an interleaved problem set or a practical task (30 to 45 minutes).

Order rule: reviews before new material. A learner who only does new lessons is collecting, not learning.

### 6.2 Lesson template

1. **Title and the one-sentence takeaway.**
2. **Why this matters to you** (link to a current work project or goal).
3. **Pretest**: 2 to 3 questions, not scored.
4. **Context** (history: map/timeline; quantitative: motivating problem; business: a short case).
5. **Core content** in segments of 150 to 400 words, each followed by a "why?" or "explain this step" prompt.
6. **Worked example(s)** with self-explanation prompts (quantitative and practical).
7. **Non-example / common mistakes.**
8. **Free recall**: "Without scrolling up, write the main points." AI grades and highlights gaps.
9. **Practice**: problems, scenario or application task, matched to subject type (section 5).
10. **Cards**: 3 to 6, auto-drafted by AI from the lesson, edited and approved by the learner (editing is itself elaboration).
11. **Apply it**: one action in real life within 7 days, with a follow-up reflection prompt.
12. **Source and further reading** (collapsed by default, to discourage collecting).

Target length: 10 to 15 minutes of study per lesson. Split anything longer.

### 6.3 Card-writing rules (from Wozniak, Matuschak, and the retrieval research)

1. Understand before you memorise. No cards from lessons not yet completed.
2. One idea per card (minimum information principle). If a card has "and", split it.
3. Prefer typed or spoken recall over recognition; use multiple choice only for discriminating confusable items.
4. Each prompt must produce the same answer every time ("light the same bulbs"); remove ambiguity.
5. Context-independent: the card must make sense a year from now without the lesson.
6. No enumerations of more than three; use cloze or separate cards per item, or an ordered memory palace.
7. Ask from multiple angles: definition → example, example → concept, cause → effect, effect → cause.
8. Include "why" and "when does it fail" cards for every important concept.
9. Personalise: link to his work ("in the ministry procurement context...").
10. Cap new cards at about 15 to 20 per day across all courses; the review load grows with every card added (Gwern's point about maintenance cost).
11. Delete or rewrite any card failed four or more times (a "leech"); it is badly written or not understood.
12. Regenerate numbers in quantitative cards; regenerate scenarios in judgement cards with AI so the learner cannot memorise the surface.

### 6.4 Review scheduling

- **Algorithm**: FSRS (open-spaced-repetition libraries exist for TypeScript, e.g. `ts-fsrs`; verify the current package before use). Desired retention 0.90 default; allow 0.85 for low-priority decks and 0.95 for exam-critical ones.
- **Ratings**: "Again / Hard / Good / Easy", but for typed answers let the AI propose the rating and the learner confirm.
- **Lesson re-quizzes**: 5-question mixed quiz on each lesson at +1 day, +7 days, +30 days, separate from cards.
- **Interleaved problem sets**: quantitative courses get a weekly mixed set drawn from all previous topics.
- **Load control**: show forecast reviews for the next 7 days before allowing new cards. If forecast exceeds 20 minutes per day, pause new material automatically.
- **Recovery after a lapse**: do not show a backlog of 400 reviews. Cap daily reviews at a fixed number (e.g., 80), order the backlog by FSRS retrievability and importance, and spread it over a week. Show the message as a fresh start, not as debt.

### 6.5 Weekly review (Sunday or chosen day, 15 minutes)

1. Numbers: days studied (of target), minutes, reviews done, retention rate, new cards, problems solved, application tasks completed.
2. Delayed check: a 10-question quiz on material from 3 to 4 weeks ago. This is the honest measure of learning.
3. Reflection (three prompts): What did I use at work this week? What did I avoid, and why? What is the one thing to change next week?
4. Plan: confirm next week's implementation intention (days, times, place) and the one course in focus.
5. Accountability: generate the weekly report and send it to the chosen partner (one tap).
6. Prune: suspend or delete leeches; archive a course if not touched in 4 weeks (see 6.9).

### 6.6 What to measure

Primary (learning):
- **True retention** on due reviews (FSRS measured recall rate) and delayed quiz scores at 7 and 30 days.
- **Problems solved correctly unaided** (quantitative) and **rubric scores** on practical tasks.
- **Application log**: number of times a learned idea was used at work.

Secondary (behaviour):
- Days with a session out of planned days (weekly consistency, not raw streak).
- Session start time vs planned time (how well the implementation intention is holding).
- Review backlog size.

Do not headline: total minutes, lessons "completed", courses enrolled. These reward collecting. Show them only in a secondary view.

### 6.7 Nudges and reminders

Channel: push notification as primary (web push / PWA), with email for the weekly report only. Optional calendar block created at onboarding (a recurring 25-minute event at the planned time), since a calendar entry is a visible commitment in a busy professional's day. Messaging apps (e.g., WhatsApp or Telegram bots) only if he already lives in them.

Timing:
- **Primary reminder**: at the time stated in the implementation intention (e.g., 06:30, or just after the evening commute). Default suggestion for this profile: early morning before work email, because later in the day ministry and startup demands will win.
- **Rescue reminder**: if not done by a set hour (e.g., 21:00), one message offering the 10-minute minimum session. Never more than two nudges per day. None after his set bedtime.
- **Lapse message**: after 2 missed days, a single message offering a fresh start; after 7, stop daily nudges and send one weekly invitation (avoid notification fatigue and guilt).

Wording (specific, planned, small, no shaming):
- Primary: "06:30, coffee, desk. 14 cards due (about 7 min), then lesson 3 of 'Systems Thinking'."
- Rescue: "Still time for the 10-minute version. Just your 14 cards. Keeps your week on track."
- Return after a miss: "Welcome back. Today is a return day: 8 cards, 5 minutes, and your week is still intact."
- Fresh start: "Monday 7 December is a clean start. Backlog spread over 7 days. Your first session: 6 minutes."
- Weekly report subject: "Week 48: 5/5 days, 89% recall, 3 ideas used at work."

Avoid: "You'll lose your streak!" style loss messages as the default. Loss aversion works short-term, but threats on a long streak drive the all-or-nothing collapse. Use them sparingly, perhaps only when a freeze is unavailable and the week target is at risk.

### 6.8 Accountability set-up (onboarding)

1. Choose a weekly target (e.g., 5 sessions), not a daily one.
2. Write the implementation intention.
3. Choose one accountability partner and how they get the weekly report.
4. Optional: set a commitment contract (stake per missed week) through stickK or Beeminder, or a manual deal with the partner.
5. Optional: choose a temptation bundle.
6. Choose one focus course for the next 4 weeks (maximum two active courses).

### 6.9 How to avoid building instead of studying (the collector's fallacy, builder edition)

This learner's specific risk is that building the academy, generating courses and tweaking features feels like learning. Rules:

1. **Study before build.** The app's admin/authoring area unlocks only after the day's review is done (a self-imposed commitment device). Track "study minutes vs build minutes" and show the ratio in the weekly review.
2. **Work-in-progress limit.** Maximum two active courses. A new course can be created, but it goes into a "backlog" shelf and cannot be started until an active course is finished or archived.
3. **Just-in-time authoring.** Generate the next lesson only when the current one is completed. No generating a 40-lesson course in one evening.
4. **Course completion is defined by a test, not by content.** A course is "done" when the final delayed test (at 30 days) is passed and one application task is logged.
5. **Feature freeze windows.** For example, no new features in the first 30 days of the habit; only bug fixes. Ideas go into a parking list reviewed monthly.
6. **Collected material quota.** Saved articles or sources expire after 30 days unless turned into a lesson or cards. A collection counter visible on the dashboard ("12 items saved, 2 processed") makes the fallacy concrete.
7. **Monthly honest metric.** "How much do I remember from last month, and what did I use?" If the answer is low, the next month has no new courses.

---

## 7. Honest caveats

- Most learning-science evidence comes from undergraduates studying for tests days or weeks later; transfer to an adult professional learning for years is plausible but less measured.
- Many effect sizes come from lab settings and shrink in the field. The Mayer multimedia numbers show this clearly (large medians vs g = 0.37 overall).
- Motivation research is weaker than memory research. Several famous findings have replicated poorly (ego depletion; Ariely's commitment-device data has been questioned, per Beeminder's blog; the laptop note-taking result). Grit's added value is small.
- Company data (Duolingo) is self-reported, commercially motivated and mostly correlational.
- Commitment devices work mainly for people who already value the goal, and few people opt in.
- Deliberate-practice findings depend heavily on definition; in professional domains, practice hours alone explain little.
- The academy should therefore run its own small experiments (e.g., alternate reminder wordings by week) and judge by the delayed-retention and consistency metrics in 6.6.

---

## 8. Sources

Sources marked [opened] were fetched directly; [search] appeared in search results with abstracts or summaries read; [unverified] are cited from memory or secondary mention without a URL being opened.

**Learning techniques and memory**
- Dunlosky et al. (2013), Improving Students' Learning With Effective Learning Techniques. PDF copy: https://www.unb.ca/fredericton/cetl/_assets/documents/teaching-tips/instructional-methods/effectivelearningtechniquescogedpsychology.pdf [search]; APS release: https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html [search]
- Donoghue and Hattie (2021), A Meta-Analysis of Ten Learning Techniques: https://www.doi.org/10.3389/feduc.2021.581216 [search]
- Roediger and Karpicke (2006), Test-enhanced learning: https://pubmed.ncbi.nlm.nih.gov/16507066/ [search]; WashU release (61% vs 40%): https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/ [search]
- Adesope, Trevisan and Sundararajan (2017), Rethinking the Use of Tests: https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/ [search]; g ≈ 0.70 reported in https://pmc.ncbi.nlm.nih.gov/articles/PMC10409703 [search, exact value unverified]
- Cepeda et al. (2008), Spacing effects in learning: a temporal ridgeline: https://pubmed.ncbi.nlm.nih.gov/19076480/ [search]; https://escholarship.org/uc/item/0kp5q19x [search]
- Brunmair and Richter (2019), Similarity matters: meta-analysis of interleaved learning: https://pubmed.ncbi.nlm.nih.gov/31556629/ [search]; preprint https://www.psychologie.uni-wuerzburg.de/fileadmin/06020400/2019/Brunmair_Richter_in_press__2019_META-ANALYSIS_OF_INTERLEAVED_LEARNING.pdf [search]
- Rohrer, Dedrick, Hartwig and Cheung (2020), interleaved maths RCT: https://ies.ed.gov/ncee/wwc/Study/88770 [search]; https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf [search]
- Kornell and Bjork (2008), Learning concepts and categories: https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Kornell_Bjork_2008_PsychScience.pdf [search]; https://pubmed.ncbi.nlm.nih.gov/18578849/ [search]
- Bisra et al. (2018), Inducing self-explanation: a meta-analysis: https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf [search]; BPS digest https://www.bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies [search]
- Chi et al. (1994), Eliciting self-explanations improves understanding: https://pcl.sitehost.iu.edu/rgoldsto/courses/cogscilearning/chiselfexplanation.pdf [search]
- Pressley et al. (1987), elaborative interrogation [unverified; cited via Dunlosky et al.]
- Kalyuga (2007), Expertise reversal effect: https://link.springer.com/article/10.1007%2Fs10648-007-9054-3 [search]; Worked-example effect overview: https://en.wikipedia.org/wiki/Worked-example_effect [search]
- Mayer, multimedia principles: https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf [search]; https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870 [search]
- Pretesting review (2023): https://link.springer.com/10.1007/s10648-023-09814-5 [search]; Pretesting vs posttesting: https://pubmed.ncbi.nlm.nih.gov/33793291/ [search]
- Berres and Erdfelder (2021), sleep benefit in episodic memory (doi 10.1037/bul0000350), summarised in https://madoc.bib.uni-mannheim.de/64706/1/SabrinaBerres_Dissertation.pdf [search]; Newbury et al. (2021) sleep deprivation meta-analysis: https://pmc.ncbi.nlm.nih.gov/articles/PMC8893218/ [search]
- Mar et al. (2021), narrative vs expository texts meta-analysis: https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577 [search]
- Urry et al. (2021), note-taking replication: https://www.psychologicalscience.org/news/releases/no-benefit-handwriting-notes.html [search]
- Dresler et al. (2017), Mnemonic training reshapes brain networks: https://pmc.ncbi.nlm.nih.gov/articles/PMC5439266 [search]; Stanford news https://med.stanford.edu/news/all-news/2017/03/memorization-tool-bulks-up-brains-internal-connections.html [search]
- Pomodoro vs self-regulated breaks (2023): https://pubmed.ncbi.nlm.nih.gov/36859717/ [search]; scoping review (2025): https://link.springer.com/article/10.1186/s12909-025-08001-0 [search]

**Spaced repetition practice and tools**
- Gwern, Spaced Repetition for Efficient Learning: https://gwern.net/spaced-repetition [search]
- Matuschak and Nielsen, How can we develop transformative tools for thought? (mirror): https://www.gwern.net/docs/www/numinous.productions/94dd287b2d0b4815f872128ca41c21647895df91.html [search]
- Matuschak, How to write good prompts: https://andymatuschak.org/prompts/ [search]
- Wozniak, Twenty rules of formulating knowledge: https://www.supermemo.com/en/archives1990-2015/articles/20rules [unverified, URL from search summary]; summary https://nishio.github.io/quartz_deploy/20-rules-to-structure-knowledge [search]
- FSRS optimal retention: https://github.com/open-spaced-repetition/fsrs4anki/wiki/The-optimal-retention [search]; Anki algorithm FAQ: https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md [search]; benchmark: https://expertium.github.io/Benchmark.html [search]; https://github.com/open-spaced-repetition [search]
- Tietze, The Collector's Fallacy: https://www.zettelkasten.de/posts/collectors-fallacy [search]; Matuschak note: https://notes.andymatuschak.org/Collecting_material_feels_more_useful_than_it_usually_is [search]

**Expertise and expert learners**
- Macnamara, Hambrick and Oswald (2014), deliberate practice meta-analysis: https://pubmed.ncbi.nlm.nih.gov/24986855/ [search]
- Ericsson (2020) reply and debate: https://pmc.ncbi.nlm.nih.gov/articles/PMC8049893/ [search]; Macnamara and Maitra (2019) replication: https://hhs.purdue.edu/skill-learning-and-performance-lab/wp-content/uploads/sites/43/2024/08/macnamara-maitra-2019-the-role-of-deliberate-practice-in-expert-performance-revisiting-ericsson-krampe-tesch-romer.pdf [search]
- Oakley and Sejnowski, Learning How to Learn: https://www.coursera.org/learn/learning-how-to-learn?page=4 [search]
- Young, Ultralearning (summary): https://www.shortform.com/blog/ultralearning-principles/ [search]
- Brown, Roediger and McDaniel (2014), Make It Stick [unverified, book]
- Farnam Street on mental models and reading: https://fs.blog/shane-parrish-mental-models/ [search]; https://fs.blog/2014/05/remembering-what-you-read/ [search]

**Motivation, habits and discipline**
- Gollwitzer and Sheeran (2006), implementation intentions meta-analysis: https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes [search]; NCI summary https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions [search]
- Gollwitzer et al. (2009), When intentions go public: https://pubmed.ncbi.nlm.nih.gov/19389130/ [search]
- Lally et al. (2010), How are habits formed: https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit [search]; https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/ [search]
- Ryan and Deci (2000), Self-determination theory: https://pubmed.ncbi.nlm.nih.gov/11392867/ [search]
- Steel (2007), The nature of procrastination: https://prism.ucalgary.ca/handle/1880/47914 [search]; Temporal motivation theory: https://en.wikipedia.org/wiki/Temporal_motivation_theory [search]
- Credé, Tynan and Harms (2017), Much ado about grit: https://pubmed.ncbi.nlm.nih.gov/27845531/ [search]
- Harkin et al. (2016), monitoring goal progress: https://eprints.whiterose.ac.uk/91437/ [search]; APA release https://www.apa.org/news/press/releases/2015/10/progress-goals [search]
- Milkman, Minson and Volpp (2014), temptation bundling: https://pmc.ncbi.nlm.nih.gov/articles/PMC4381662/ [search]
- Dai, Milkman and Riis (2014), fresh start effect: https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Dai_Fresh_Start_2014_Mgmt_Sci.pdf [search]; 2015 follow-up https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Dai-Milkman-Riis_2015_TemporalLandmarks_APS_0956797615605818.pdf [search]
- Milkman et al. (2021), Megastudies (Nature): https://ideas.repec.org/a/nat/nature/v600y2021i7889d10.1038_s41586-021-04128-4.html [search]; CMU summary https://www.cmu.edu/dietrich/news/news-stories/2021/megastudy-exercise.html [search]
- Sharif and Shu (2017), emergency reserves: https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/Designing-More-Effective-Goals-by-Using-Emergency-Reserves-A-Field-Experiment.pdf [search]; https://anderson-review.ucla.edu/emergency-reserves/ [search]
- Giné, Karlan and Zinman (2010), CARES commitment contract: https://www.povertyactionlab.org/print/pdf/node/1468 [search]
- Patterson (2018), behavioural tools in a MOOC: https://econpapers.repec.org/RePEc:eee:jeborg:v:153:y:2018:i:c:p:293-321 [search]; PBS coverage https://www.pbs.org/newshour/education/researchers-cut-procrastination-making-less-fun [search]
- Commitment devices overview: https://en.wikipedia.org/wiki/Commitment_device [search]; Beeminder on Ariely data concerns: https://blog.beeminder.com/ariely [search]
- Sailer and Homner (2020), Gamification of learning meta-analysis: https://link.springer.com/article/10.1007/s10648-019-09498-w [search]
- Duolingo, How the streak builds habit: https://blog.duolingo.com/how-duolingo-streak-builds-habit [opened]; Duolingo streak research: https://blog.duolingo.com/duolingo-streak-research/ [search]; Mobbin streak design study: https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs [search]
- Fogg (Tiny Habits) and Clear (Atomic Habits) [unverified, books; used only where they restate cue-based habit research]
- Forte (Building a Second Brain) [unverified, book]
