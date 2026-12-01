import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl21-arbitrary-sign", en: "Arbitrariness of the sign", ar: "اعتباطية العلامة اللغوية", definition: md`Saussure (1916): no natural link joins a word's sound to its meaning; the link is a social convention.`, lesson: "pl21-l01", category: "technical" },
  { id: "pl21-sound-symbolism", en: "Sound symbolism (bouba/kiki effect)", ar: "الرمزية الصوتية (تأثير بوبا وكيكي)", definition: md`The tendency, found across many languages, to match some sounds to some shapes or sizes: "bouba" to round, "kiki" to spiky.`, lesson: "pl21-l01", category: "technical" },
  { id: "pl21-universal-grammar", en: "Universal grammar", ar: "النحو الكلي", definition: md`Chomsky's proposal of an inborn language faculty that constrains which grammars children can learn. Influential and contested.`, lesson: "pl21-l01", category: "technical" },
  { id: "pl21-poverty-stimulus", en: "Poverty of the stimulus", ar: "حجة فقر المُدخَل اللغوي", definition: md`The argument that children learn complex grammar from too little and too messy input for learning alone to explain it.`, lesson: "pl21-l01", category: "technical" },
  { id: "pl21-linguistic-relativity", en: "Linguistic relativity (Sapir-Whorf hypothesis)", ar: "النسبية اللغوية (فرضية سابير-وورف)", definition: md`The idea that language shapes thought: the strong version (determinism) is rejected; the weak version (influence on habits of attention) has modest support.`, lesson: "pl21-l01", category: "technical" },
  // l02
  { id: "pl21-logographic", en: "Logographic writing", ar: "الكتابة الرمزية (اللوغوغرافية)", definition: md`A writing system whose signs stand mainly for words or meaningful word parts, such as Chinese characters.`, lesson: "pl21-l02", category: "technical" },
  { id: "pl21-abjad", en: "Abjad", ar: "الأبجدية الصامتية (الأبجد)", definition: md`An alphabet that writes consonants and leaves most vowels unmarked, such as Arabic, Hebrew and Phoenician.`, lesson: "pl21-l02", category: "technical" },
  { id: "pl21-ijam", en: "I'jam (letter dots)", ar: "الإعجام (تنقيط الحروف)", definition: md`The dots that distinguish Arabic letters sharing one shape, such as ب ت ث; systematised in the first Islamic centuries.`, lesson: "pl21-l02", category: "technical" },
  { id: "pl21-harakat", en: "Harakat (vowel marks)", ar: "الحركات (التشكيل)", definition: md`Signs for short vowels and related features in Arabic script; their modern form is credited to al-Khalil ibn Ahmad of Basra.`, lesson: "pl21-l02", category: "technical" },
  { id: "pl21-root-pattern", en: "Root and pattern", ar: "الجذر والوزن", definition: md`The Semitic way of building words: a consonant root (k-t-b, writing) placed into a vowel pattern (maktab, kitab, katib).`, lesson: "pl21-l02", category: "technical" },
  { id: "pl21-diglossia", en: "Diglossia", ar: "الازدواجية اللغوية", definition: md`Ferguson (1959): a community using a high variety (fusha) for formal and written jobs and a low variety (dialect) for everyday speech.`, lesson: "pl21-l02", category: "technical" },
  // l03
  { id: "pl21-linear-perspective", en: "Linear perspective", ar: "المنظور الخطي", definition: md`Drawing depth from one fixed viewpoint, with receding parallel lines meeting at a vanishing point (Brunelleschi, Alberti, fifteenth-century Florence).`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-vanishing-point", en: "Vanishing point", ar: "نقطة التلاشي", definition: md`The point on the horizon line (the viewer's eye level) where receding parallel lines appear to meet.`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-aniconism", en: "Aniconism", ar: "تجنّب تصوير الكائنات الحية", definition: md`Avoidance of images of living beings, characteristic of religious Islamic art in mosques and Qur'ans, though not of all Islamic art.`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-arabesque", en: "Arabesque", ar: "التوريق (الأرابيسك)", definition: md`Endlessly scrolling plant ornament, one of the three core elements of Islamic art with calligraphy and geometry.`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-girih", en: "Girih", ar: "زخرفة الگره (العُقدة)", definition: md`Persian for "knot": interlaced geometric strapwork patterns, made in later periods with a set of standard tile shapes.`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-kufic-naskh", en: "Kufic and Naskh scripts", ar: "الخط الكوفي وخط النسخ", definition: md`Kufic: angular script of early Qur'ans and buildings. Naskh: rounded, clear book hand, the basis of most printed Arabic.`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-impressionism", en: "Impressionism", ar: "الانطباعية", definition: md`1870s Paris painting of light and modern life with visible brushstrokes, first exhibited independently in 1874.`, lesson: "pl21-l03", category: "technical" },
  { id: "pl21-cubism", en: "Cubism", ar: "التكعيبية", definition: md`The modernist style of Picasso and Braque (from 1907) showing an object from several viewpoints at once on a flat surface.`, lesson: "pl21-l03", category: "technical" },
  // l04
  { id: "pl21-equal-temperament", en: "Equal temperament", ar: "السلّم المعدَّل", definition: md`Tuning that divides the octave into 12 equal semitones of ratio $2^{1/12}$, so every key sounds equally slightly impure.`, lesson: "pl21-l04", category: "technical" },
  { id: "pl21-maqam", en: "Maqam", ar: "المقام", definition: md`An Arabic melodic mode: a characteristic scale with typical phrases, a centre note and a mood, sometimes using intervals between Western semitones.`, lesson: "pl21-l04", category: "technical" },
  { id: "pl21-vitruvian-triad", en: "Firmness, commodity and delight", ar: "المتانة والمنفعة والجمال (ثلاثية فيتروفيوس)", definition: md`Vitruvius's three qualities of good architecture, in Henry Wotton's 1624 English.`, lesson: "pl21-l04", category: "technical" },
  { id: "pl21-form-follows-function", en: "Form follows function", ar: "الشكل يتبع الوظيفة", definition: md`Louis Sullivan's principle (1896) that a building's shape should derive from its use; the slogan of modern architecture.`, lesson: "pl21-l04", category: "technical" },
  { id: "pl21-hero-journey", en: "Hero's journey (monomyth)", ar: "رحلة البطل (الأسطورة الواحدة)", definition: md`Campbell's (1949) pattern of departure, initiation and return, which he claimed underlies many myths. Influential and contested.`, lesson: "pl21-l04", category: "technical" },
  { id: "pl21-narrative-fallacy", en: "Narrative fallacy", ar: "مغالطة السرد", definition: md`Taleb's (2007) term for forcing a neat causal story onto events, hiding luck and making the past look predictable.`, lesson: "pl21-l04", category: "technical" },
];

export default glossary;
