import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp02-levelt-model", en: "Levelt's model of speech production", ar: "نموذج ليفلت لإنتاج الكلام", definition: md`Willem Levelt's (1989) model of speaking in three stages: conceptualiser (what to say), formulator (words and grammar), articulator (sounds), with self-monitoring.`, lesson: "sp02-l01", category: "technical" },
  { id: "sp02-conceptualiser", en: "Conceptualiser", ar: "مرحلة التخطيط المفاهيمي", definition: md`The stage of speech production that decides what to say; macroplanning chooses the ideas and their order.`, lesson: "sp02-l01", category: "technical" },
  { id: "sp02-formulator", en: "Formulator", ar: "مرحلة الصياغة اللغوية", definition: md`The stage that turns the planned message into words, grammar and sounds; less automatic in a second language.`, lesson: "sp02-l01", category: "technical" },
  { id: "sp02-working-memory", en: "Working memory", ar: "الذاكرة العاملة", definition: md`The small, temporary store you hold and manipulate information in while thinking or speaking; about four chunks in the focus of attention (Cowan 2001).`, lesson: "sp02-l01", category: "technical" },
  { id: "sp02-pre-task-planning", en: "Pre-task planning", ar: "التخطيط المسبق قبل الكلام", definition: md`Time to plan before speaking; in second-language research it improves fluency and complexity (Foster and Skehan 1996; Yuan and Ellis 2003).`, lesson: "sp02-l01", category: "technical" },
  { id: "sp02-signposting", en: "Signposting", ar: "العلامات الإرشادية في الكلام", definition: md`Announcing the structure of what you will say and marking each move: "There are two reasons", "The second reason", "So, in short".`, lesson: "sp02-l01", category: "pm" },
  { id: "sp02-discourse-marker", en: "Discourse marker (macro and micro)", ar: "أدوات الربط الخطابي", definition: md`Words that organise speech. Macro-markers signal overall structure and help listeners; micro-markers ("well", "OK", "so") mostly fill time.`, lesson: "sp02-l01", category: "technical" },
  { id: "sp02-rule-of-three", en: "Rule of three (tricolon)", ar: "قاعدة الثلاثة", definition: md`Grouping points or phrases in threes, which sounds complete and is easy to remember; use only when you really have three.`, lesson: "sp02-l01", category: "pm" },
  { id: "sp02-formulaic-sequence", en: "Formulaic sequence (lexical chunk)", ar: "التعابير الجاهزة (القوالب اللفظية)", definition: md`A multi-word phrase stored and retrieved as one unit ("There are two reasons"), which costs less working memory than building it word by word.`, lesson: "sp02-l01", category: "technical" },
  // l02
  { id: "sp02-bluf", en: "Bottom line up front (BLUF)", ar: "الخلاصة أولاً", definition: md`Answer, decision or request first; then key facts; then the next step. From US military writing practice.`, lesson: "sp02-l02", category: "pm" },
  { id: "sp02-prep", en: "PREP (Point, Reason, Example, Point)", ar: "إطار الفكرة، السبب، المثال، الفكرة", definition: md`A frame for opinions and recommendations: position, reason, one concrete example, position restated.`, lesson: "sp02-l02", category: "pm" },
  { id: "sp02-pyramid-principle", en: "Pyramid principle", ar: "مبدأ الهرم", definition: md`Barbara Minto's method: the governing thought on top, supported by grouped points and then evidence.`, lesson: "sp02-l02", category: "pm" },
  { id: "sp02-hedge", en: "Hedge", ar: "التحوّط اللفظي (عبارات التردد)", definition: md`A word that weakens a statement ("maybe", "I think", "possibly"). Replace several hedges with one real condition: "Yes, if...".`, lesson: "sp02-l02", category: "pm" },
  // l03
  { id: "sp02-scqa", en: "SCQA (Situation, Complication, Question, Answer)", ar: "إطار الوضع، التعقيد، السؤال، الإجابة", definition: md`Minto's introduction frame: shared situation, what changed, the question it raises, your answer.`, lesson: "sp02-l03", category: "pm" },
  { id: "sp02-what-so-what", en: "What / So what / Now what", ar: "ماذا؟ وما أهميته؟ وماذا بعد؟", definition: md`Fact, meaning, action. From reflective practice (Borton 1970; Rolfe and colleagues 2001); for updates and data.`, lesson: "sp02-l03", category: "pm" },
  { id: "sp02-past-present-future", en: "Past / Present / Future", ar: "الماضي، الحاضر، المستقبل", definition: md`A time frame for progress updates and journeys; keep the past to about a fifth of the answer.`, lesson: "sp02-l03", category: "pm" },
  { id: "sp02-frame", en: "Frame (answer structure)", ar: "إطار الإجابة", definition: md`A reusable shape for a type of answer (BLUF, PREP, SCQA and others), chosen from the question before you start speaking.`, lesson: "sp02-l03", category: "pm" },
  // l04
  { id: "sp02-tmay", en: "\"Tell me about yourself\"", ar: "حدّثنا عن نفسك", definition: md`The opening question of interviews and introductions; answer with Present, Past, Future, one thread and a hook.`, lesson: "sp02-l04", category: "pm" },
  { id: "sp02-thread", en: "Thread", ar: "الخيط الناظم", definition: md`The one idea that links the steps of your story and explains why they belong together.`, lesson: "sp02-l04", category: "pm" },
  { id: "sp02-hook", en: "Hook", ar: "نقطة الربط (الخطّاف)", definition: md`The final sentence of an introduction that connects you to the listener and gives the conversation somewhere to go.`, lesson: "sp02-l04", category: "pm" },
  { id: "sp02-position-frame", en: "Position frame", ar: "إطار إبداء الرأي", definition: md`Position, two reasons, one condition or counter-argument, position again: for "What do you think about X?".`, lesson: "sp02-l04", category: "pm" },
  { id: "sp02-counter-argument", en: "Counter-argument", ar: "الحجة المضادة", definition: md`The strongest reason against your position; naming it yourself makes your position more credible.`, lesson: "sp02-l04", category: "pm" },
];

export default glossary;
