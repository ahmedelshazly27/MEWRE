import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl22-comparative-religion", en: "Comparative religion", ar: "مقارنة الأديان", definition: md`The academic study of religions side by side, describing their beliefs, practices and history without deciding which is true.`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-abrahamic", en: "Abrahamic traditions", ar: "الديانات الإبراهيمية", definition: md`Judaism, Christianity and Islam: monotheistic traditions that trace their story to Abraham (Ibrahim) and share prophets and scripture.`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-tawhid", en: "Tawhid", ar: "التوحيد", definition: md`The oneness of God, the central belief of Islam.`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-karma", en: "Karma", ar: "الكارما (قانون الجزاء على الأعمال)", definition: md`In the traditions born in India, the principle that actions have consequences that shape this and future lives.`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-samsara", en: "Samsara", ar: "سمسارا (دورة الولادة المتكررة)", definition: md`The cycle of death and rebirth from which Hindu, Buddhist, Jain and Sikh traditions seek liberation (moksha or nirvana).`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-four-noble-truths", en: "Four Noble Truths", ar: "الحقائق النبيلة الأربع", definition: md`The Buddha's core teaching: suffering exists, it arises from craving, it can cease (nirvana), and the Noble Eightfold Path leads there.`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-dao", en: "Dao and wu wei", ar: "الطاو واللافعل (وو وي)", definition: md`In Daoism, the dao is the way of nature; wu wei is effortless, unforced action in harmony with it.`, lesson: "pl22-l01", category: "technical" },
  { id: "pl22-methodological-agnosticism", en: "Methodological agnosticism", ar: "اللاأدرية المنهجية (تعليق الحكم عند الوصف)", definition: md`Ninian Smart's stance for studying religion: while describing a faith, neither affirm nor deny its truth claims.`, lesson: "pl22-l01", category: "technical" },
  // l02
  { id: "pl22-existentialism", en: "Existentialism", ar: "الوجودية", definition: md`A nineteenth- and twentieth-century movement (Kierkegaard, Sartre, and loosely Camus) that starts from concrete human existence: choice, freedom, anxiety and meaning.`, lesson: "pl22-l02", category: "technical" },
  { id: "pl22-existence-precedes-essence", en: "Existence precedes essence", ar: "الوجود يسبق الماهية", definition: md`Sartre (1945): humans have no purpose given in advance; they exist first and define themselves by their choices.`, lesson: "pl22-l02", category: "technical" },
  { id: "pl22-bad-faith", en: "Bad faith", ar: "سوء النية (خداع الذات)", definition: md`Sartre's term for deceiving yourself that you have no choice, by hiding behind a role, a rule or circumstances.`, lesson: "pl22-l02", category: "technical" },
  { id: "pl22-absurd", en: "The absurd", ar: "العبث", definition: md`Camus (1942): the clash between the human need for meaning and a world that gives no answer.`, lesson: "pl22-l02", category: "technical" },
  { id: "pl22-logotherapy", en: "Logotherapy", ar: "العلاج بالمعنى", definition: md`Viktor Frankl's school of psychotherapy, built on the will to meaning as the primary human drive.`, lesson: "pl22-l02", category: "technical" },
  { id: "pl22-existential-vacuum", en: "Existential vacuum", ar: "الفراغ الوجودي", definition: md`Frankl's term for boredom and emptiness in people who have comfort and security but no sense of purpose.`, lesson: "pl22-l02", category: "technical" },
  // l03
  { id: "pl22-harvard-study", en: "Harvard Study of Adult Development", ar: "دراسة هارفارد لنمو البالغين", definition: md`A study following 268 Harvard men and 456 inner-city Boston men since 1938 (later their families); its main finding links relationship quality to health and happiness.`, lesson: "pl22-l03", category: "institutional" },
  { id: "pl22-cantril-ladder", en: "Cantril ladder", ar: "سلّم كانتريل (تقييم الحياة)", definition: md`A survey question asking people to rate their life from 0 (worst possible) to 10 (best possible); the measure behind the World Happiness Report.`, lesson: "pl22-l03", category: "technical" },
  { id: "pl22-eudaimonic", en: "Eudaimonic well-being", ar: "الرفاه القائم على المعنى (اليودايمونيا)", definition: md`Well-being as meaning, purpose and growth, from Aristotle's eudaimonia (flourishing), as distinct from moment-to-moment pleasure.`, lesson: "pl22-l03", category: "technical" },
  { id: "pl22-adversarial-collaboration", en: "Adversarial collaboration", ar: "التعاون بين المتنافسين علميًا", definition: md`Researchers with opposing findings agree on a method and analyse the data together, as Killingsworth, Kahneman and Mellers did on income and happiness (2023).`, lesson: "pl22-l03", category: "technical" },
  { id: "pl22-heritability", en: "Heritability", ar: "التوريث (نسبة التباين الوراثي)", definition: md`The share of differences between people in a population, in a given environment, associated with genetic differences; not a share of one person's trait.`, lesson: "pl22-l03", category: "technical" },
  // l04
  { id: "pl22-golden-rule", en: "Golden rule", ar: "القاعدة الذهبية (عامل الناس بما تحب أن يعاملوك به)", definition: md`Treat others as you would want to be treated; found in Confucian, Jewish, Christian, Islamic and other traditions.`, lesson: "pl22-l04", category: "technical" },
  { id: "pl22-maqasid", en: "Maqasid al-sharia", ar: "مقاصد الشريعة", definition: md`The purposes of Islamic law; al-Ghazali summarised them as protecting religion, life, intellect, lineage and property, and al-Shatibi developed the theory.`, lesson: "pl22-l04", category: "institutional" },
  { id: "pl22-ethical-fading", en: "Ethical fading", ar: "تلاشي البعد الأخلاقي", definition: md`Tenbrunsel and Messick (2004): the ethical side of a decision drops out of view through euphemism, framing, small steps and self-deception.`, lesson: "pl22-l04", category: "pm" },
  { id: "pl22-front-page-test", en: "Front-page test", ar: "اختبار الصفحة الأولى", definition: md`Would you be comfortable seeing this act reported on tomorrow's front page by a critical reporter? Associated with Warren Buffett (1991).`, lesson: "pl22-l04", category: "pm" },
  { id: "pl22-conflict-of-interest", en: "Conflict of interest", ar: "تضارب المصالح", definition: md`A situation in which a personal interest (family, gifts, investments) could influence, or appear to influence, an official or professional decision.`, lesson: "pl22-l04", category: "contractual" },
  { id: "pl22-wasta", en: "Wasta", ar: "الواسطة", definition: md`Using personal connections to obtain a favour or service; ranges from a harmless introduction to bypassing merit and fair procedure.`, lesson: "pl22-l04", category: "institutional" },
];

export default glossary;
