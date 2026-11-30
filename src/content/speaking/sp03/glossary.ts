import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp03-speech-rate", en: "Speech rate", ar: "معدل الكلام", definition: md`Words per minute, pauses included. Briefings are comfortable at roughly 130 to 160 wpm.`, lesson: "sp03-l01", category: "technical" },
  { id: "sp03-articulation-rate", en: "Articulation rate", ar: "معدل النطق", definition: md`Syllables per second of actual speaking time, with pauses removed.`, lesson: "sp03-l01", category: "technical" },
  { id: "sp03-silent-pause", en: "Silent pause", ar: "الوقفة الصامتة", definition: md`A pause with no sound. At a boundary between ideas it sounds deliberate and gives planning time.`, lesson: "sp03-l01", category: "technical" },
  { id: "sp03-filled-pause", en: "Filled pause (filler)", ar: "الوقفة المملوءة (كلمات الحشو)", definition: md`A hesitation filled with a sound or word such as "eh", "umm" or "you know".`, lesson: "sp03-l01", category: "technical" },
  { id: "sp03-thought-group", en: "Thought group", ar: "المجموعة الفكرية (وحدة الكلام)", definition: md`A short chunk said as one unit with one focus word, followed by a brief pause.`, lesson: "sp03-l01", category: "technical" },
  // l02
  { id: "sp03-sentence-stress", en: "Sentence stress", ar: "النبر في الجملة", definition: md`Stressing content words and reducing function words, so the important words stand out.`, lesson: "sp03-l02", category: "technical" },
  { id: "sp03-focus-word", en: "Focus word", ar: "كلمة التركيز", definition: md`The word in a thought group carrying the main stress, usually new or contrasting information.`, lesson: "sp03-l02", category: "technical" },
  { id: "sp03-contrastive-stress", en: "Contrastive stress", ar: "النبر التقابلي", definition: md`Moving the main stress to a word to contrast or correct: "We **didn't** approve it."`, lesson: "sp03-l02", category: "technical" },
  { id: "sp03-schwa", en: "Schwa", ar: "الصائت المحايد (الشوا)", definition: md`The weak, neutral vowel in unstressed syllables, as in the first sound of *about*.`, lesson: "sp03-l02", category: "technical" },
  { id: "sp03-intonation", en: "Intonation", ar: "التنغيم", definition: md`The rise and fall of pitch across a thought group: fall for statements, rise for yes/no questions and lists, fall-rise for reservation.`, lesson: "sp03-l02", category: "technical" },
  { id: "sp03-uptalk", en: "Uptalk (high rising terminal)", ar: "التنغيم الصاعد في نهاية الجملة الخبرية", definition: md`A rising tune at the end of statements; normal in many Englishes, but may sound uncertain to senior listeners.`, lesson: "sp03-l02", category: "technical" },
  { id: "sp03-vocal-fry", en: "Vocal fry", ar: "البحة الصريرية (الصوت المتحشرج)", definition: md`A low, creaky voice quality, often at the end of a breath; judged less competent in some listener studies.`, lesson: "sp03-l02", category: "technical" },
  // l03
  { id: "sp03-projection", en: "Projection", ar: "إسقاط الصوت", definition: md`Being heard by the furthest listener through breath and an open mouth, without straining the throat.`, lesson: "sp03-l03", category: "technical" },
  { id: "sp03-lombard-effect", en: "Lombard effect", ar: "تأثير لومبارد", definition: md`The automatic increase in vocal effort when speaking in noise (Lombard, 1911).`, lesson: "sp03-l03", category: "technical" },
  { id: "sp03-articulation", en: "Articulation", ar: "النطق ومخارج الحروف", definition: md`How fully and precisely sounds are formed, especially consonants and word endings.`, lesson: "sp03-l03", category: "technical" },
  { id: "sp03-shadowing", en: "Shadowing", ar: "تقنية المحاكاة الصوتية المتزامنة (الظل)", definition: md`Repeating a recording aloud a fraction of a second behind the speaker, copying rhythm, stress and tune.`, lesson: "sp03-l03", category: "technical" },
  // l04
  { id: "sp03-intelligibility", en: "Intelligibility", ar: "الوضوح والقابلية للفهم", definition: md`Whether a listener actually understands the words and message.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-comprehensibility", en: "Comprehensibility", ar: "سهولة الفهم", definition: md`How much effort a listener needs to understand speech.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-accent", en: "Accent", ar: "اللكنة", definition: md`How different speech sounds from the listener's own variety; partly independent of intelligibility.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-minimal-pair", en: "Minimal pair", ar: "الزوج الأدنى", definition: md`Two words that differ in one sound, such as park and bark.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-consonant-cluster", en: "Consonant cluster", ar: "التجمع الصامتي (تتابع الحروف الساكنة)", definition: md`Two or more consonants together, as in *spring* or *asked*.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-epenthesis", en: "Epenthesis (vowel insertion)", ar: "إقحام الصائت", definition: md`Adding a vowel to break up a cluster, as in "i-spring"; less damaging than deleting a consonant.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-lingua-franca-core", en: "Lingua Franca Core", ar: "النواة الصوتية للغة المشتركة", definition: md`Jenkins's list of pronunciation features that matter most for intelligibility between non-native speakers.`, lesson: "sp03-l04", category: "technical" },
  { id: "sp03-aspiration", en: "Aspiration", ar: "النفث (الهائية)", definition: md`The puff of air after p, t or k at the start of a stressed syllable in English.`, lesson: "sp03-l04", category: "technical" },
];

export default glossary;
