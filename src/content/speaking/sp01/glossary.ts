import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp01-fluency", en: "Fluency", ar: "الطلاقة", definition: md`Fast, smooth, automatic access to the language you know while speaking in real time; distinct from knowing the language.`, lesson: "sp01-l01", category: "technical" },
  { id: "sp01-levelt-model", en: "Levelt's speech production model", ar: "نموذج ليفلت لإنتاج الكلام", definition: md`Willem Levelt's (1989) model: conceptualiser, formulator and articulator, with a self-checking monitor.`, lesson: "sp01-l01", category: "technical" },
  { id: "sp01-conceptualiser", en: "Conceptualiser", ar: "مرحلة صياغة الفكرة (المُفاهِم)", definition: md`The stage that decides what to say and in what order, producing a preverbal message. Needs conscious attention.`, lesson: "sp01-l01", category: "technical" },
  { id: "sp01-formulator", en: "Formulator", ar: "مرحلة الصياغة اللغوية", definition: md`The stage that retrieves words and builds grammar (grammatical encoding) and then the sound plan (phonological encoding).`, lesson: "sp01-l01", category: "technical" },
  { id: "sp01-monitor", en: "Monitor (self-monitoring)", ar: "المراقبة الذاتية للكلام", definition: md`The loop that checks planned and spoken output and triggers repairs; over-active under anxiety.`, lesson: "sp01-l01", category: "technical" },
  { id: "sp01-automaticity", en: "Automaticity", ar: "التلقائية (الأداء الآلي)", definition: md`Processing that is fast, effortless and needs little attention, built through many repetitions of use.`, lesson: "sp01-l01", category: "technical" },
  { id: "sp01-utterance-fluency", en: "Utterance fluency", ar: "طلاقة الأداء الكلامي", definition: md`Measurable features of speech: speed, breakdown (pauses) and repair (restarts, corrections).`, lesson: "sp01-l01", category: "technical" },
  // l02
  { id: "sp01-working-memory", en: "Working memory", ar: "الذاكرة العاملة", definition: md`The limited-capacity system that holds and manipulates information for a few seconds while you use it.`, lesson: "sp01-l02", category: "technical" },
  { id: "sp01-foreign-language-anxiety", en: "Foreign language anxiety", ar: "قلق اللغة الأجنبية", definition: md`Anxiety specific to using a second language, most strongly associated with speaking (Horwitz, Horwitz and Cope, 1986).`, lesson: "sp01-l02", category: "technical" },
  { id: "sp01-formulaic-sequence", en: "Formulaic sequence (chunk)", ar: "التعبير الجاهز (الكتلة اللفظية)", definition: md`A multi-word unit stored and retrieved whole, such as "the short answer is".`, lesson: "sp01-l02", category: "technical" },
  { id: "sp01-four-three-two", en: "4/3/2 technique", ar: "تقنية ٤/٣/٢ للطلاقة", definition: md`Nation's drill: the same talk three times to new listeners in 4, 3 and 2 minutes.`, lesson: "sp01-l02", category: "pm" },
  { id: "sp01-task-repetition", en: "Task repetition", ar: "تكرار المهمة", definition: md`Repeating the same speaking task so later performances become more fluent (Bygate).`, lesson: "sp01-l02", category: "pm" },
  { id: "sp01-speech-rate", en: "Speech rate", ar: "معدل الكلام", definition: md`Words spoken per minute; a measure of speed fluency.`, lesson: "sp01-l02", category: "technical" },
  // l03
  { id: "sp01-filled-pause", en: "Filled pause", ar: "الوقفة المملوءة (أصوات التردد)", definition: md`A vocalised hesitation such as uh or um; verbal fillers such as basically or you know play a similar role.`, lesson: "sp01-l03", category: "technical" },
  { id: "sp01-silent-pause", en: "Silent pause", ar: "الوقفة الصامتة", definition: md`A stretch of silence in speech. At a boundary it sounds deliberate; mid-clause it sounds like word searching.`, lesson: "sp01-l03", category: "technical" },
  { id: "sp01-mid-clause-pause", en: "Mid-clause pause", ar: "الوقفة في منتصف الجملة", definition: md`A pause inside an idea, usually before a word being retrieved; typical of L2 speakers (Tavakoli, 2011).`, lesson: "sp01-l03", category: "technical" },
  { id: "sp01-perceived-fluency", en: "Perceived fluency", ar: "الطلاقة كما يدركها المستمع", definition: md`The listener's judgement of fluency; mainly driven by pauses and speed (Bosker and colleagues, 2013).`, lesson: "sp01-l03", category: "technical" },
  { id: "sp01-mehrabian", en: "7-38-55 rule (misreading)", ar: "قاعدة مهرابيان ٧-٣٨-٥٥ (فهم خاطئ شائع)", definition: md`The false generalisation that communication is 7 % words, 38 % tone, 55 % body language, drawn from narrow 1967 experiments on judging feelings.`, lesson: "sp01-l03", category: "technical" },
  // l04
  { id: "sp01-anxiety-loop", en: "Speaking anxiety loop", ar: "حلقة قلق التحدث", definition: md`Threat, arousal, self-focus, less working memory, more pauses, a sense of failure, more threat.`, lesson: "sp01-l04", category: "pm" },
  { id: "sp01-reappraisal", en: "Arousal reappraisal", ar: "إعادة تفسير الاستثارة (القلق كحماس)", definition: md`Interpreting pre-performance arousal as excitement or readiness rather than trying to calm down.`, lesson: "sp01-l04", category: "pm" },
  { id: "sp01-cyclic-sighing", en: "Cyclic sighing", ar: "التنهد الدوري (زفير طويل)", definition: md`Two inhales through the nose, then a long slow exhale through the mouth, repeated for a few minutes.`, lesson: "sp01-l04", category: "pm" },
  { id: "sp01-power-pose", en: "Power posing", ar: "وضعيات القوة", definition: md`Expansive postures claimed (2010) to change hormones; the hormonal effect failed to replicate.`, lesson: "sp01-l04", category: "technical" },
  { id: "sp01-deliberate-practice", en: "Deliberate practice", ar: "الممارسة المتعمدة", definition: md`Targeted practice at the edge of ability with immediate feedback and repetition (Ericsson and colleagues, 1993).`, lesson: "sp01-l04", category: "pm" },
  { id: "sp01-baseline", en: "Baseline self-assessment", ar: "التقييم الذاتي المبدئي (خط الأساس)", definition: md`A dated recording scored on fillers and mid-clause pauses per minute, lost threads and a self-rating, for later comparison.`, lesson: "sp01-l04", category: "pm" },
];

export default glossary;
