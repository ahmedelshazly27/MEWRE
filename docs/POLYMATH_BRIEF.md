# Brief: Polymath track (Track 5), the learning method and how to write for it

Read first: `docs/research/2026-12-learning-method.md` sections 1, 5a, 5b, 6.2 and 6.3 (the evidence this brief is
built on), `src/content/schema.ts` (types `Lesson`, `Block`, `Question`, `KeyConcept`), `docs/FOUNDER_BRIEF.md`
(ids, module shape, house style, validation: follow it, with the `pl` prefix), and one finished Polymath lesson for
format, `src/content/polymath/pl04/l01.ts` (Janet's law).

You own only the files named in your task. Other authors work in parallel. No git, no npm install, no dev server.

## Who the learner is

A Kuwaiti engineer in his late twenties: MSc in sustainable energy, project manager at Kuwait's Ministry of Electricity,
Water and Renewable Energy, founder of early ventures. Fluent Arabic and English. He loves named ideas (Pareto, Janet's
law, game theory) and wants to be a polymath: know the big ideas of many fields and use them wisely in how he thinks
and speaks. **He knows very little history.** He is busy and easily distracted: lessons must be short, clear, and make
him produce answers, not just read. Address him as "you".

## The method (why lessons look like this)

Evidence (see the research file): retrieval beats rereading; spacing; self-explanation (g ≈ 0.55); context before
detail; narrative helps memory; one idea per card; examples and non-examples; applying an idea to your own life is what
makes it transferable. So every lesson:

1. starts with the **takeaway** (one sentence) and the **context** (who, when, where, what was going on);
2. teaches in **short segments** (150 to 400 words), each followed within a screen or two by a `explain` pause or an
   inline `question`;
3. gives a canonical example, an example from his world (ministry, energy projects, startups, Kuwait, family life),
   and a **non-example** (what looks like it but is not);
4. states the **limits** and the strength of evidence;
5. ends with an **apply** task for this week, a quiz and well-made flashcards.

## Lesson fields (all required for Polymath)

- `takeaway`: one sentence, the thing to remember a year from now (max ~30 words).
- `apply`: one concrete action for this week that uses the lesson in his life (for example "In your next project
  meeting, ask what the base rate is before anyone estimates a date. Note what happened."). Specific, doable in one go.
- `minutes`: 25 to 35. Shorter than before: split a big topic into two lessons rather than one long one.
- `objectives` 3 to 4, `concepts` 3 to 6 (competency ids `pl-*`, see `src/content/tracks.ts`; add a new competency only
  if your task says so).
- Sections: `theory` (the idea and the story), `applied` (worked examples taken apart, discrimination practice),
  `field` (using it in conversation and decisions, pitfalls, the short exercise). The validator requires all three.
- `quiz` 5 to 7, `flashcards` 8 to 12.

## The background rule (most important new rule)

**Every person, event, place, era, institution or story mentioned gets context the first time it appears in the
module**, unless it is common knowledge for an educated Kuwaiti (for example "the Prophet Muhammad", "the United
States"). Use a `callout` with `tone: "context"` (title it, for example, "Who was Abraham Wald?" or "What was the Cold
War?"). In 60 to 150 words answer: **when and where**, **what was going on in the world then** (the bigger situation),
**who the person was** (role, why they mattered), and **why it matters for this idea**. Dates as anchors ("in 1943,
in the middle of the Second World War, when British and American bombers were flying over Germany and many did not
come back..."). Never assume he knows a war, empire, revolution, philosopher or scientist. When a lesson spans several
dated events, add a `timeline` block (oldest first, years as numbers, negative for BCE, 4 to 10 events, short labels).

## New blocks to use

- `{ kind: "explain", prompt, answer }`: a self-explanation pause. Prompt asks WHY or HOW ("Why does a 1-year span
  feel shorter at 40 than at 10, according to Janet?"). `answer` is a model explanation of 2 to 5 sentences. Use 2 to 3
  per lesson, placed right after the segment they test.
- `{ kind: "timeline", title?, events: [{ year, label, detail? }], caption? }`.
- `{ kind: "callout", tone: "context", title, md }`: the background box.
- Existing: `callout` tones `why`, `pitfall`, `tip`, `unverified`; `worked` (mode worked or faded), `question`,
  `matrix` (2x2), `flow`, `chart`, `feynman`, `scenario`, `xref`, `sources`, `widget` (see `src/content/widgets.ts`;
  `concept-map` with `props: { module: "plXX" }` works).

## Three lesson types

Pick the type that fits each lesson and follow its loop.

**A. Idea lesson** (laws, principles, effects, mental models, philosophical ideas). For each named idea (2 to 4 per
lesson, not more): name and one-sentence statement; origin with a `context` callout; mechanism (why it holds);
evidence strength (solid, mixed, contested, misquoted) and why; limits; canonical example; example from his world;
non-example; "say it well" (one natural sentence for conversation). Then an `explain` pause. Quiz and cards favour:
own-words definition, example to concept ("which idea is this?"), discrimination between confusable ideas, "when does
it fail?", "what is the strongest objection?".

**B. History or story lesson** (periods, events, civilisations, people). Context first: a `timeline` and a short "the
world before" segment; then the story (named people, stakes, decisions, what they could have done differently); the
causal chain (a `flow` block: cause, cause, event, consequence); one short primary-source quote if you are sure of it
(otherwise none); "so what for today"; a link to an idea elsewhere in the track. Sequence and causation matter more
than exact dates: 3 to 6 anchor dates per lesson. Quiz and cards favour: "why did X lead to Y?", "which came first?",
"what did [person] decide at [moment] and what were the alternatives?", counterfactuals. Use `order` questions for
sequences. Avoid "list the seven causes" (split them).

**C. Science or mathematics lesson** (physics, biology, maths, computing). Motivating puzzle first ("why does a hot
cup of coffee never get hotter on its own?"); intuition with a visual (`chart`, `flow`, `matrix` or a table); the formal
statement with an `equation` only if it helps (and a `formulas` entry); a worked example with real numbers (`worked`,
then a `faded` one with numeric checks); the history of the discovery in a `context` callout; common misconceptions;
what it means for how he thinks. Quiz and cards favour: predict-the-outcome, misconception checks, "which principle
explains this?", order-of-magnitude estimates.

## Flashcard rules (Wozniak, Matuschak)

1. One idea per card. If the answer has "and", split it.
2. Same answer every time: precise prompts, no ambiguity.
3. Makes sense a year from now without the lesson (name the idea or the context in the prompt).
4. No lists longer than three; split or use one card per item.
5. Ask from several angles across the cards: definition, example to name, cause to effect, effect to cause,
   "why is it true?", "when does it fail?", "who and when?".
6. At least one card per important idea links it to his life ("At the ministry, where would Goodhart's law bite?").
7. History cards: causal and sequence cards over date cards. 1 to 3 date cards per lesson at most, for anchor dates.

## Module shape

4 lessons per module (history modules may have 5), `estimatedHours` = total minutes / 60. Module: `titleAr` (real
Arabic), `summary`, `whyItMatters` (2 to 4 sentences, why it matters to him), `exam` 8 to 10 integrative questions,
`glossary` 15 to 25 terms with real Arabic, `formulas` (only if used), `references` 6 to 10 real sources (books,
encyclopaedias such as Britannica or the Stanford Encyclopedia of Philosophy, papers; never invent URLs; unsure URL
means publisher root plus `unverified: true`), `cheatSheet` (two printed pages, Track 0 format), at least one
`scenario` and one `feynman` block. Must-know concepts in `src/content/key/<id>.ts` (5 to 7 tier 1, 2 to 3 tier 2,
format of `src/content/key/m01.ts`, `ar: []`, `why` = why it matters to him).

## House style and accuracy

- No em dashes. `md` tagged templates: no backticks, no `${`; `$` only for math; currencies as KWD, USD.
- British English, short paragraphs, bold key terms on first use.
- Accuracy above all. Do not invent quotes, dates, statistics or anecdotes. Contested or uncertain claims go in a
  `callout` with tone `unverified`. Popular myths are named as myths. Religion, politics and history are treated
  neutrally and respectfully, presenting what historians and scholars say and where they disagree; never mock beliefs.
- Kuwait and the Gulf: only well-established facts; anything uncertain flagged.

## Validate

`npx tsx scripts/validate-content.ts <id>` must report zero issues and `npx tsc --noEmit -p . 2>&1 | grep "<id>"` must
be empty. Validate after each lesson file. If the validator crashes on another author's half-written file, wait a
minute and retry. Finish with a report under 200 words: lessons, visuals, counts, anything uncertain.

---

## Existing modules (pl01 to pl11): what a retrofit means

Edit only your module's files. Keep the content; make it fit the method:
1. Add `takeaway` and `apply` to every lesson.
2. Add a `context` callout for every person, event, place, era or story that lacks background (this is the main job:
   read every lesson for names, wars, empires, institutions, eras and anecdotes, and explain them as above). Put it at
   or just before the first mention.
3. Add a `timeline` where a lesson involves several dated events or people across time.
4. Add 2 `explain` pauses per lesson after key segments (you may convert an existing paragraph's question into one).
5. Fix flashcards against the rules (split lists, add "why" and "when does it fail" cards where missing; keep 8 to 14).
6. Do not remove existing questions or ids; you may add new ones with new ids. Keep `minutes` honest (add 5 if you added
   a lot). Validate.

## New modules (pl12 to pl24)

Use the competency ids in brackets (added to the track).

- **pl12 The story of humanity: from the first humans to 1900** (`pl-history`, 5 lessons). Type B. Early humans and
  the farming revolution; first cities, writing, law and states (Mesopotamia, Egypt, Indus, China); the axial age and
  the classical empires (Persia, Greece, Rome, Maurya, Han); the medieval world (Byzantium, the Islamic caliphates,
  China under Tang and Song, the Mongols, Europe's Middle Ages); the making of the modern world (printing, the
  Renaissance and Reformation, the age of oceans and empires, the scientific revolution, the Enlightenment, the
  Industrial Revolution, the French and American revolutions). Big picture and causes (why the West rose when it did,
  with the main competing explanations: Diamond, Pomeranz's great divergence, institutions). A master timeline.
- **pl13 The modern world: 1900 to today** (`pl-history`, 5 lessons). Type B. The First World War and the end of four
  empires (including the Ottoman Empire and what replaced it in the Middle East: mandates, Sykes-Picot, new states);
  revolutions and the Great Depression; the Second World War; the Cold War, decolonisation and the oil age; 1990 to
  today (the end of the USSR, globalisation, 9/11, 2008, China's rise, the digital age). Neutral on contested
  questions (for example Israel and Palestine: state the main events and the different narratives without taking
  sides).
- **pl14 The Arab and Islamic world: history and ideas** (`pl-history`, 5 lessons). Type B with idea segments.
  Arabia before Islam; the rise of Islam and the early caliphates (historical account, respectful, citing what
  historians agree on and where Muslim tradition and academic history differ); the Abbasids and the House of Wisdom
  (translation movement, al-Khwarizmi, al-Kindi, Ibn Sina, al-Biruni, al-Razi) and al-Andalus; the Ottomans, decline
  and the Nahda; the Gulf and Kuwait (the Bani Utbah settlement in the eighteenth century, pearling and trade, the
  1899 agreement with Britain, oil discovered at Burgan in 1938, independence in 1961, the constitution of 1962, the
  1990 invasion and the 1991 liberation, the oil state). Flag anything uncertain. Cross-link pl08 (Ibn al-Haytham)
  and pl10 (al-Ghazali, Ibn Rushd, Ibn Khaldun) instead of repeating them.
- **pl15 Physics and the universe** (`pl-science`, 4 lessons). Type C. Newton and the clockwork universe; energy,
  heat and entropy (the laws of thermodynamics, why time has a direction); fields, light and relativity (Maxwell,
  Einstein, E = mc², time dilation with GPS as the example); the quantum world and the cosmos (uncertainty,
  probability, the Big Bang, the scale of the universe, what we do not know: dark matter and dark energy).
- **pl16 Life, evolution and the brain** (`pl-science`, 4 lessons). Type C. Evolution by natural selection (Darwin,
  Wallace; common misconceptions); DNA and genes (Mendel, Watson, Crick, Rosalind Franklin; genes and environment);
  germs, vaccines and how medicine learned (Semmelweis, Pasteur, Jenner, randomised trials); the brain (neurons,
  plasticity, memory, sleep; with cautions about pop neuroscience such as "left-brain right-brain" and "10 per cent of
  the brain").
- **pl17 Mathematics as a way of thinking** (`pl-math`, 4 lessons). Type C. Zero, place value and algebra (India to
  Baghdad to Europe, al-Khwarizmi); exponential growth, compounding, doubling time (rule of 70) and logarithms; proof,
  infinity and limits (Euclid, Cantor, Gödel in plain words); statistics for thinking (mean vs median, distributions,
  sampling, correlation; link pl02 and pl08).
- **pl18 Technology, computing and AI** (`pl-tech`, 4 lessons). Type C with idea segments. Turing and what a computer
  is; Shannon and information; how the internet works; Moore's law and its slowing; algorithms and complexity in plain
  words; S-curves of adoption, Amara's law, Kranzberg's laws; a short history of AI and how large language models work
  (simplified, accurate), with their limits.
- **pl19 Politics, power and the state** (`pl-society`, 4 lessons). Type A with context. Machiavelli; the social
  contract (Hobbes, Locke, Rousseau); Montesquieu and separation of powers; Weber on the state and legitimacy;
  democracy and its forms; international relations (realism, liberalism; the Thucydides trap, contested; soft power,
  Nye; geography and power with caution). Link Ibn Khaldun (pl10). Neutral throughout.
- **pl20 Money, markets and economic history** (`pl-economics`, 4 lessons). Types A and B. What money is (barter
  story and its critics), banks and fractional reserves, central banks; inflation and hyperinflation (Weimar Germany,
  Zimbabwe); Adam Smith, Keynes and Hayek, Schumpeter's creative destruction; Bretton Woods, the end of gold, the
  petrodollar, the resource curse and Dutch disease (with Gulf relevance, carefully).
- **pl21 Language, art and culture** (`pl-culture`, 4 lessons). Type A with B segments. How language works (Chomsky,
  Sapir-Whorf and the evidence), writing systems and the story of Arabic; how to look at art (perspective in the
  Renaissance, Islamic geometric art and calligraphy, Impressionism, modernism); music and architecture basics; the
  power and the abuse of story (the hero's journey and its critics).
- **pl22 Meaning, belief and the good life** (`pl-philosophy`, 4 lessons). Type A. The world's major religions and
  belief systems described neutrally and historically (core ideas, founders, spread; for Islam keep to what any
  respectful comparative course would say); existentialism (Kierkegaard, Sartre, Camus) and Frankl on meaning; what
  happiness research shows (Harvard Study of Adult Development, relationships; with cautions); ethics in everyday
  decisions (link pl10).
- **pl23 Health and the human body** (`pl-science`, 4 lessons). Type C. Sleep (what is solid and what is overstated,
  for example in popular books); exercise and longevity; nutrition (what is known, what is contested, how to read a
  diet claim); stress and the body (acute vs chronic, the evidence on breathing and mindfulness). Practical, careful,
  not medical advice.
- **pl24 Law and justice** (`pl-society`, 4 lessons). Types A and B. From Hammurabi to Roman law; Islamic law (sources:
  Qur'an, Sunnah, ijma, qiyas; schools; historical development; described accurately and respectfully); common law vs
  civil law and Kuwait's mixed system (carefully, flag uncertainty); the rule of law, Magna Carta, rights; theories of
  justice (Rawls's veil of ignorance, Nozick, desert).
