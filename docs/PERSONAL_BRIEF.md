# Brief: writing a personal-track module (Speaking & Presence, Polymath, علوم الرجاجيل)

Read first, in this order: `docs/FOUNDER_BRIEF.md` (lesson shape, module shape, ids, house style and validation: follow
every rule there, replacing the `fc` prefix with your module's prefix), `src/content/schema.ts` (types `Module`,
`Lesson`, `Block`, `Question`, `KeyConcept`), and one finished lesson for format: `src/content/founder/fc04/l02.ts`.
Then this file: the general rules, your track's section and your module's scope.

You own ONLY `src/content/<track>/<id>/` (replace the placeholder `index.ts`; add `l01.ts`..., `exam.ts`,
`glossary.ts`, `formulas.ts`, `references.ts`, optional `cheatsheet.ts`) and `src/content/key/<id>.ts` (`ar: []`).
Other authors write the other modules at the same time. No git, no npm install, no dev server.

## Who the learner is

A Kuwaiti engineer in his late twenties: MSc Sustainable Energy Technology, former systems engineer, now a
renewable-energy project manager at Kuwait's Ministry of Electricity, Water and Renewable Energy (MEWRE) and a founder
of early ventures. Fluent in Arabic (mother tongue) and English (studied in English, lived in the Netherlands). He
learns by understanding mechanisms, then needs drills and repetition to make it automatic. He is busy and easily
distracted, so lessons must be tight, concrete and immediately usable, with plenty to memorise and to say out loud.
Address him as "you". Never name or describe anyone from his ventures in these tracks.

## What these tracks are for

These are personal-development tracks, not technical ones. The three-layer lesson shape still applies (the validator
requires it), read as:

- `theory`: the idea and the mechanism behind it (why it works, where it comes from, what the evidence says).
- `applied`: drills and worked examples: a real example taken apart step by step (`worked`, mode "worked"), then
  practice. Use `faded` examples only when there is a number to check.
- `field`: using it in his real life: the ministry, meetings, investors, the diwaniya, family occasions, social
  settings in Kuwait. What goes wrong (`callout` tone `pitfall`), a `checklist`, and the `short` exercise where he
  PRODUCES something (an answer he would say, a reply, a short talk outline) with a precise `rubric` (4 to 6 points)
  and a strong `modelAnswer`.

## Module and lesson size

- 4 lessons per module (capstones: 2 to 3), each 30 to 45 minutes (`minutes`). `estimatedHours` = total.
- Each lesson: the "Why this matters for you" `callout` (tone `why`) first; at least one visual (`widget`, a markdown table,
  `flow`, `matrix` or `chart`); `quiz` 5 to 7 questions (mix mcq, multi, order, decision; numeric where natural;
  1 to 2 marked `diagnostic: true`); `flashcards` 8 to 12 (memorisation matters here: one fact, phrase or idea per
  card).
- At least one `scenario` per module and one `feynman` block per module.
- Module: `titleAr` (real Arabic), `summary`, `whyItMatters` (2 to 4 sentences), `exam` 8 to 10 integrative questions,
  `glossary` 12 to 25 terms (each with real Arabic `ar`), `formulas` (only if you use `equation` blocks; may be empty),
  `references` 4 to 10 real sources (books, papers, reputable institutions; never invent URLs; if unsure of the exact
  URL, use the publisher's root and set `unverified: true`), `cheatSheet` in the Track 0 format (two printed pages:
  `##` sections, bold-lead bullets, tables).
- Must-know concepts in `src/content/key/<id>.ts`: 5 to 7 tier 1 and 2 to 3 tier 2, format of
  `src/content/key/m01.ts`. Field `why` = why it matters to him (career, meetings, family and social life), not to a
  PM. `picture` may be an analogy or a mental image. English text, `termAr` in Arabic.

## House style (enforced)

- Never use the em dash character. Commas, colons, parentheses or full stops.
- `md` tagged templates: no backticks, no `${`; `$` only for math; currencies as KWD, USD.
- British English. Short paragraphs. Bold key terms on first use.
- Accuracy above all. Do not invent studies, quotes, dates, statistics, proverbs or phrases. If you are not sure,
  leave it out or put it in a `callout` with tone `unverified` saying exactly what to check.

## Validate

`npx tsx scripts/validate-content.ts <id>` must report zero issues, and
`npx tsc --noEmit -p . 2>&1 | grep "<track>/<id>\|key/<id>"` must be empty. Validate after each lesson file.
Finish with a short report: lessons, visuals and widgets used, counts (questions, cards, glossary), anything uncertain.

---

## Track 5 · Speaking & Presence (`src/content/speaking/spXX`, competencies `sp-*`)

His problem in his words: he had a good education, but when he speaks English under stress he pauses a lot, loses the
thread and ends up sounding like he cannot speak English. He wants to articulate thoughts fluently, present himself
well and become a confident public speaker.

Rules for this track:
- Ground it in evidence: speech production (Levelt's model: conceptualise, formulate, articulate), working-memory
  load in a second language, formulaic sequences and lexical chunks, fluency research (task repetition, Nation's
  4/3/2 technique, shadowing), speech anxiety (arousal, reappraisal as excitement, slow exhalation), deliberate
  practice. Name the source of each claim.
- Bust myths honestly: the 7-38-55 rule is a misreading of Mehrabian's narrow experiments; power posing's hormonal
  effects failed to replicate. Say so where relevant.
- Every lesson gives him PHRASES to memorise (tables of "instead of... say..."), STRUCTURES (PREP, BLUF, SCQA,
  What/So what/Now what, Past/Present/Future, rule of three) and DRILLS.
- Every lesson's `applied` section embeds the `speak-drill` widget with prompts written for that lesson
  (`props: { prompts: [...], frame: "PREP", prep: 15, seconds: 60 }`), plus at least one worked example that rewrites a
  rambling, pause-filled answer into a clear one, step by step.
- Contexts: the ministry (briefing a director, answering a minister's question, a meeting with a contractor), investor
  and customer meetings, conference panels, networking, job interviews, social small talk.

Modules:
- sp01 Why you pause: fluency under pressure. Levelt's model and where second-language speakers stall; working memory
  and stress; the difference between knowing English and fluency; fillers vs silent pauses (a silent pause reads as
  confidence); the anxiety loop and how to break it (breathing, reappraisal, preparation of openings); a baseline
  self-assessment with the speak-drill.
- sp02 Structure first: frameworks for clear answers. Decide structure before words; PREP, BLUF, SCQA, What/So
  what/Now what, Past/Present/Future, the rule of three, signposting ("there are two reasons..."); answering "tell me
  about yourself" and "what do you think about X".
- sp03 Voice and delivery. Pace (words per minute), pausing deliberately, intonation and stress in English (sentence
  stress, rising vs falling), volume, articulation drills, vocal fry and uptalk, reading aloud and shadowing, pronunciation
  features Arabic speakers commonly carry into English (p/b, v/f, vowel length, consonant clusters) handled without
  shame: clarity, not accent elimination.
- sp04 Words that carry: vocabulary and phrasing. Lexical chunks and phrase banks for opinions, agreeing and
  disagreeing politely, hedging vs asserting, transitions, buying time ("That's a good question, let me think about the
  best way to put it"), precise verbs instead of vague ones, cutting filler words, idioms worth knowing and ones to
  avoid; building a personal phrase bank.
- sp05 Impromptu speaking, questions and pushback. Answering unexpected questions, the pause-then-frame technique,
  bridging, "I don't know" said well, handling hostile or tricky questions, interruptions, disagreeing with a senior
  person, Q&A after a talk.
- sp06 Presentations and talks. Designing a talk (one message, audience, structure), openings and closings, storytelling
  (situation, complication, resolution), slides that support speech, rehearsal method, nerves on the day, presenting to
  ministry officials vs investors vs a conference.
- sp07 Presence: introductions, small talk and meetings. Introducing yourself (the 30-second version), small talk
  and keeping a conversation going (questions, following threads), body language without myths (eye contact, posture,
  gestures, stillness), speaking up in meetings, being concise, video calls, networking events, cross-cultural notes
  (Kuwaiti vs Dutch vs American directness).
- sp08 Capstone: your practice system (2 to 3 lessons). A 20-minute daily routine combining the drills, a weekly
  recorded talk and how to review it, tracking progress (fillers per minute, lost threads, self-rating), a 30-day plan,
  and a final integrated challenge. The module exam is the track capstone.

## Track 6 · Polymath (`src/content/polymath/plXX`, competencies `pl-*`)

He loves named laws, principles, effects and theories (Pareto, Janet's law, game theory...) and wants to be a polymath:
know the big ideas across fields and use them wisely in how he speaks and thinks. Each lesson teaches 4 to 6 named
ideas, grouped by a theme.

For EVERY idea, give, in this order (a compact `md` block or a table plus prose):
1. **Name** and the one-sentence statement to memorise.
2. **Origin**: who, when, in what context (be exact; if attribution is disputed, say so).
3. **Why it holds**: the mechanism.
4. **Evidence strength**: solid, mixed, contested or misquoted, and why (for example, the Dunning-Kruger effect's
   statistical critique; the 10,000-hour rule as a distortion of Ericsson; the marshmallow test's weak replication;
   ego depletion's failed replications; the Mehrabian misreading).
5. **Limits**: when it does not apply.
6. **Example**: everyday, work (the ministry, projects, startups) or history.
7. **Say it well**: one natural sentence he could use in conversation without sounding pretentious.

Use numbers where an idea is quantitative (Pareto distributions, Bayes with base rates, expected value, Janet's ratio,
Weber-Fechner, payoff matrices, compounding, Metcalfe) with `equation` blocks, `formulas` entries, worked examples
and `faded` checks. Use `matrix` blocks for 2x2s (payoff matrices, Eisenhower) and `chart` blocks for curves. Include
the Arabic name in the glossary (for example قانون باريتو، معضلة السجين، شفرة أوكام، العصبية for asabiyyah).

Modules (each idea at least once; you may add closely related ones):
- pl01 How to think with models. Mental models and Munger's latticework; map is not the territory (Korzybski); first
  principles; inversion (Jacobi, Munger); second-order thinking; circle of competence; Occam's razor and Hanlon's
  razor (brief here, deeper in pl08 and pl09 if needed); the Feynman technique.
- pl02 Probability, risk and decisions. Base rates and Bayes' theorem; expected value; regression to the mean;
  survivorship bias (Wald and the bombers, with the caveat about the popular telling); law of large numbers vs the
  gambler's fallacy; the Lindy effect; black swans and fat tails (Taleb); Kelly-style sizing intuitively; ergodicity
  in brief.
- pl03 How minds mislead: biases and heuristics. System 1 and 2 (Kahneman and Tversky); anchoring; availability;
  confirmation bias; loss aversion and prospect theory; framing; sunk cost fallacy; hindsight bias; fundamental
  attribution error; the Dunning-Kruger effect (with the critique); the halo effect; the IKEA effect.
- pl04 Time, perception and happiness. Janet's law (Paul Janet, 1877: perceived length of a period proportional to
  age; the logarithmic consequence; the novelty explanation and the holiday paradox); Parkinson's law; Hofstadter's
  law and the planning fallacy; the peak-end rule; hedonic adaptation; the Weber-Fechner law; the spacing effect and
  Ebbinghaus forgetting curve; the Zeigarnik effect (with replication caveats).
- pl05 Economics, incentives and the 80/20 world. The Pareto principle (Pareto 1896 on land, Juran's "vital few";
  power laws vs the literal 80/20); opportunity cost; comparative advantage (Ricardo); Goodhart's and Campbell's laws;
  the cobra effect (and its uncertain historical basis); tragedy of the commons and Ostrom's answer; Jevons paradox;
  Gresham's law; incentives ("show me the incentive, I'll show you the outcome", Munger).
- pl06 Game theory and strategy. Games, players, payoffs; the prisoner's dilemma; Nash equilibrium; dominant
  strategies; zero-sum vs positive-sum; repeated games and tit-for-tat (Axelrod); the stag hunt; chicken and credible
  commitment (Schelling); focal points; signalling and costly signals; BATNA in negotiation; Sun Tzu briefly for
  strategy vocabulary.
- pl07 Systems, complexity and organisations. Feedback loops (reinforcing, balancing); stocks and flows (Meadows);
  emergence; Gall's law; Conway's law; Chesterton's fence; unintended consequences (Merton); Murphy's law;
  Le Chatelier's principle as a metaphor; network effects and Metcalfe's law; the Peter principle; Parkinson's law of
  triviality (bikeshedding); Brooks's law.
- pl08 Science, evidence and argument. Falsifiability (Popper); paradigm shifts (Kuhn); Ibn al-Haytham and the
  experimental method; correlation vs causation and confounders; Occam's razor in depth; Hitchens's razor; the Sagan
  standard; Brandolini's law; Sturgeon's law; the replication crisis; steelmanning vs strawmanning; common logical
  fallacies (ad hominem, false dilemma, slippery slope, appeal to authority, motte-and-bailey).
- pl09 People, influence and society. Cialdini's principles (reciprocity, commitment, social proof, authority, liking,
  scarcity, unity); Dunbar's number (and its debate); the Matthew effect; the Pygmalion and Golem effects; the Overton
  window; the bystander effect (and the 2019 reanalysis); the spotlight effect; the Benjamin Franklin effect;
  Maslow's hierarchy (and its weak evidence).
- pl10 Philosophy and wisdom traditions. Stoicism (dichotomy of control, Epictetus, Marcus Aurelius); the Socratic
  method; Aristotle's golden mean; Ibn Khaldun's asabiyyah and the cycle of dynasties (Muqaddimah, 1377); al-Ghazali
  on doubt; Ibn Rushd; Hume's is-ought gap; Kant's categorical imperative in one lesson with utilitarianism (the
  trolley problem); antifragility (Taleb); Pascal's wager briefly; Confucius on rectification of names briefly.
- pl11 Capstone: using ideas well in conversation (2 to 3 lessons). How to bring an idea into a conversation
  naturally (story first, name second; never lecture); choosing the right model for a situation; how ideas combine
  (for example Pareto with Parkinson for time management; game theory with incentives); a review map of every idea
  in the track by field; integrated scenarios at the ministry, in a diwaniya debate and with investors.
  Grep `src/content/polymath/pl*/l*.ts` at the end and link with `xref` only to ids that exist.

## Track 7 · علوم الرجاجيل (`src/content/rajajeel/rjXX`, competencies `rj-*`)

His words: he is weak in his own Kuwaiti dialect and in علوم الرجاجيل: he does not know how to reply to a lot of
things; Kuwaitis greet a lot, thank a lot and speak very expressively, and he wants to learn it. Arabic is his mother
tongue, so no transliteration and no Arabic grammar lessons: teach Kuwaiti usage.

Rules for this track:
- Write every expression in Arabic script, in the Kuwaiti form (for example شلونك، شخبارك، وايد، زين، يبه، صج، شدعوة).
  Explanations are in English; tables of phrases use columns such as | When | They say | You reply | Note |.
  Wrap Arabic-only table cells and lines as plain text (the site renders Arabic right to left).
- Only use expressions that are well established in Kuwaiti or wider Gulf usage. Where usage varies by family, tribe,
  generation or region (حضر/بدو), say so. Where you are not certain, put it in a `callout` with tone `unverified`
  telling him to confirm with an older relative. Never invent proverbs or phrases.
- Religious formulas must be exact (for example عظم الله أجركم، أحسن الله عزاكم، غفر الله لميتكم; ما تشوف شر;
  طهور إن شاء الله; تقبل الله منا ومنكم). Prefer the most common reply and list accepted alternatives.
- Embed the `phrase-drill` widget in every lesson's `applied` section with that lesson's pairs
  (`props: { title: "...", pairs: [{ say: "...", reply: "...", note: "..." }] }`, 8 to 15 pairs).
- Use `decision` questions ("Your uncle's friend says X as you leave. Best reply?") and scenarios with branching
  choices (entering a diwaniya, a condolence visit, a minister's office). Explain not just what to say but WHY: the
  value behind it (الكرم، المروءة، احترام الكبير، الفزعة، الحشمة).
- `short` exercises: he writes what he would say in a situation; the rubric checks wording, order and register.
- Glossary `ar` holds the Arabic term; `term` is an English gloss or transliteration.
- Workplace: the ministry and government offices (addressing a وكيل or وزير, طال عمرك، يا بو فلان), WhatsApp etiquette,
  مراجعات, asking for help without demeaning yourself.

Modules:
- rj01 What علوم الرجاجيل is: values and the unwritten code. The values (الكرم، المروءة، الشهامة، احترام الكبير،
  صلة الرحم، الفزعة، الحشمة، الوفاء بالكلمة); what people notice (greeting first, standing for elders, serving others,
  not sitting with legs stretched at elders, not interrupting); the kunya (بو فلان) and why it matters; the diwaniya as
  an institution; why the replies matter (a missing reply reads as coldness or ignorance).
- rj02 Greetings and how to reply. السلام عليكم and its full reply; هلا، هلا والله، هلا وغلا، يا هلا، مرحبا، حيّاك الله
  and their replies; asking after someone (شلونك، شخبارك، شلون الأهل، عساك بخير، عساك طيب، شلون العيال) and how to answer
  and return the question; morning and evening greetings (صباح الخير/صباح النور، مساء الخير/مساء النور); greeting
  someone you have not seen for long (وينك يا رجال، فاقدينك، لا تغيب); handshake, the nose greeting and cheek kisses
  and who does what (be careful and note variation); greeting order in a room (start from the right, or the eldest
  first; note the variation); greeting women and mixed settings with care.
- rj03 Thanks, praise and blessings: the reply system. يعطيك العافية/الله يعافيك؛ مشكور/العفو؛ ما قصرت/ما سويت شي،
  واجبك؛ تسلم/الله يسلمك؛ الله يخليك؛ بيض الله وجهك/الله يبيض وجهك (check); جزاك الله خير/وإياك؛ الله يحفظك؛ ما شاء
  الله, تبارك الله (praising without envy); نعيماً/ينعم عليك (after a haircut or shower); صحة/على قلبك (after eating or
  drinking); بالعافية; complimenting someone's car, house or child; the pattern: every blessing gets a blessing back.
- rj04 The diwaniya and Arabic coffee. When and how to go, entering, greeting the host and the room, where to sit
  (صدر المجلس for elders and guests), conversation etiquette, phones, Arabic coffee: the dallah and the فنجان,
  receiving with the right hand, shaking the cup to say you have had enough, how many cups, the server's role; tea,
  dates and incense (بخور) at the end; leaving (تامرون على شي؟، بأمان الله، في حفظ الله) and the replies; election
  and political talk in diwaniyas. Flag variations.
- rj05 Occasions: weddings, births, illness, condolences, Ramadan and Eid. Weddings (مبروك، الله يتمم عليكم بخير،
  بالرفاه والبنين, عقبال عيالك) ; births (مبروك ما جاكم، يتربى في عزكم، الله يجعله من مواليد السعادة); new house,
  car, job or promotion; graduation; illness (سلامات، ما تشوف شر، طهور إن شاء الله، الله يشفيك، أجر وعافية) and the
  replies (الشر ما يجيك, الله يسلمك); condolences and the عزاء (what to say on entering, to the family, the replies
  أجرنا وأجركم/شكر الله سعيكم, how long to stay, what not to say); travel (الحمد لله على السلامة/الله يسلمك; في أمان الله);
  Ramadan (مبارك عليكم الشهر/علينا وعليك، رمضان كريم/الله أكرم، تقبل الله); Eid (عساكم من عواده، من العايدين،
  عيدكم مبارك, and the replies); the Hajj return (حج مبرور).
- rj06 The Kuwaiti dialect: everyday expressions. The expressive words that make speech warm and natural: oaths and
  emphasis (والله، والله العظيم، أقسم بالله used sparingly), agreement and acknowledgement (صج، أكيد، تم، أبشر، على
  راسي، من عيوني، ولا يهمك), politeness softeners (لو سمحت، لو تكرمت، الله يخليك), surprise and sympathy (يا حليله،
  مسكين، شدعوة، لا يكثر، والله ما قصرت), endearments between men (يا الحبيب، يالغالي، يا بعد قلبي in close circles),
  common Kuwaiti words with their standard equivalents (وايد، زين، خوش، جذي، شلون، وين، ليش، شنو، أبي، أبغي, etc.),
  and a section on registers: what is fine with friends and wrong with elders.
- rj07 Respect and rank: elders, officials and the workplace. Addressing elders (يا عمي، يا خالي for non-relatives,
  يبه in some families), standing up, kissing the head or nose of an elder, serving them first; addressing officials
  and sheikhs (طال عمرك، معالي الوزير، الشيخ), the ministry (the director, the وكيل, the office manager), meetings and
  WhatsApp; honouring someone's name (يا بو فلان); requests to someone senior; disagreeing respectfully; واسطة
  conversations handled with dignity.
- rj08 Hosting, invitations, requests and saying no. The invitation ritual (تفضل، حياك، عزيمة), insisting and
  declining gracefully (يعطيك العافية، مرة ثانية إن شاء الله), the fight over the bill, hosting at home (welcome,
  coffee, food, sending off the guest to the door or car), gifts, visiting the sick, asking for a favour and thanking
  afterwards, saying no without offence (أبشر vs a soft refusal), apologising (السموحة، حقك علي، لا تزعل).
- rj09 Proverbs, stories and the art of majlis conversation. Well-known Kuwaiti and Gulf proverbs (only real ones,
  each with meaning and when to use it), sayings about generosity and men, how stories are told in a diwaniya,
  humour and teasing (الطقطقة) and where its limits are, listening and when to speak, how to tell a story briefly,
  political and religious topics.
- rj10 Capstone: a week of real situations (2 to 3 lessons). Integrated scenarios: a full diwaniya visit, a condolence,
  a wedding, a hospital visit, Eid visits, a meeting with a وكيل, a family gathering with elders; a master table of
  every expression and its reply in the track; a daily practice plan. Grep `src/content/rajajeel/rj*/l*.ts` at the end
  and link with `xref` only to ids that exist.
