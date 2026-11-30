import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp08-deliberate-practice", en: "Deliberate practice", ar: "الممارسة المتعمَّدة", definition: md`Effortful practice on a specific weakness, just beyond current ability, with immediate feedback and repetition (Ericsson, Krampe and Tesch-Römer, 1993).`, lesson: "sp08-l01", category: "pm" },
  { id: "sp08-levelt-model", en: "Levelt's model of speaking", ar: "نموذج ليفلت لإنتاج الكلام", definition: md`Speech production in three stages: conceptualise (what to say), formulate (words and grammar), articulate (sounds). Levelt, 1989.`, lesson: "sp08-l01", category: "technical" },
  { id: "sp08-formulation", en: "Formulation", ar: "الصياغة", definition: md`The stage of speaking where the message is turned into words and grammar; less automatic in a second language, so it competes with the message for working memory.`, lesson: "sp08-l01", category: "technical" },
  { id: "sp08-working-memory", en: "Working memory", ar: "الذاكرة العاملة", definition: md`The small, temporary mental workspace used to hold and manipulate information while speaking; its capacity shrinks under stress.`, lesson: "sp08-l01", category: "technical" },
  { id: "sp08-lexical-chunk", en: "Lexical chunk (formulaic sequence)", ar: "التركيب الجاهز (الكتلة المعجمية)", definition: md`A multi-word phrase stored and retrieved as one unit ("The short answer is..."), which saves formulation effort under pressure (Wray, 2002).`, lesson: "sp08-l01", category: "technical" },
  { id: "sp08-four-three-two", en: "4/3/2 technique", ar: "تقنية 4/3/2", definition: md`Giving the same talk three times in 4, 3 and 2 minutes; later rounds are faster and smoother (Nation, 1989).`, lesson: "sp08-l01", category: "pm" },
  { id: "sp08-task-repetition", en: "Task repetition", ar: "تكرار المهمة", definition: md`Repeating the same speaking task so attention shifts from deciding content to formulation and delivery (Bygate).`, lesson: "sp08-l01", category: "pm" },
  { id: "sp08-shadowing", en: "Shadowing", ar: "المحاكاة الصوتية المتزامنة (التظليل)", definition: md`Speaking along with a model recording a fraction of a second behind it, copying rhythm, stress and chunks.`, lesson: "sp08-l01", category: "pm" },
  { id: "sp08-spacing-effect", en: "Spacing effect", ar: "أثر التباعد", definition: md`The same total practice spread over many sessions is retained better than in one long block.`, lesson: "sp08-l01", category: "technical" },
  { id: "sp08-retrieval-practice", en: "Retrieval practice", ar: "ممارسة الاسترجاع", definition: md`Recalling something from memory (saying a phrase without looking) strengthens it more than rereading it.`, lesson: "sp08-l01", category: "technical" },
  // l02
  { id: "sp08-utterance-fluency", en: "Utterance fluency", ar: "طلاقة الكلام المنطوق", definition: md`The measurable fluency of a recording: speed, breakdown (pauses, fillers) and repair (restarts). Distinct from cognitive and perceived fluency (Segalowitz, 2010).`, lesson: "sp08-l02", category: "technical" },
  { id: "sp08-filled-pause", en: "Filled pause (filler)", ar: "الوقفة المملوءة (كلمة الحشو)", definition: md`A sound or word that fills a pause: um, uh, er, or habits such as basically, you know, yaani.`, lesson: "sp08-l02", category: "technical" },
  { id: "sp08-silent-pause", en: "Silent pause", ar: "الوقفة الصامتة", definition: md`A pause without sound. At a clause boundary it sounds composed; in the middle of a phrase it sounds like searching (Tavakoli, 2011).`, lesson: "sp08-l02", category: "technical" },
  { id: "sp08-speech-rate", en: "Speech rate", ar: "سرعة الكلام (كلمة في الدقيقة)", definition: md`Words per minute: words in the transcript divided by speaking time.`, lesson: "sp08-l02", category: "technical" },
  { id: "sp08-lost-thread", en: "Lost thread", ar: "فقدان خيط الكلام", definition: md`A point where you abandon a sentence or idea, or forget where you were going, and the listener loses the link to your point.`, lesson: "sp08-l02", category: "pm" },
  { id: "sp08-repair", en: "Repair (restart)", ar: "التصحيح الذاتي (إعادة البدء)", definition: md`Going back to repeat or correct a word or phrase ("the, the", "which, which"); counted as repair fluency.`, lesson: "sp08-l02", category: "technical" },
  { id: "sp08-progress-log", en: "Progress log", ar: "سجل التقدّم", definition: md`One row per recording: prompt, fillers per minute, lost threads, speech rate, self-ratings and the one fix chosen.`, lesson: "sp08-l02", category: "pm" },
  // l03
  { id: "sp08-implementation-intention", en: "Implementation intention", ar: "نيّة التنفيذ (خطة إذا... فإن)", definition: md`An if-then plan linking a behaviour to a cue: "If I park at the ministry at 06:40, then I start the settle block" (Gollwitzer, 1999).`, lesson: "sp08-l03", category: "pm" },
  { id: "sp08-automaticity", en: "Habit automaticity", ar: "تلقائية العادة", definition: md`The point where a behaviour starts without deliberate decision; median about 66 days in Lally et al. (2010).`, lesson: "sp08-l03", category: "technical" },
  { id: "sp08-reappraisal", en: "Reappraisal as excitement", ar: "إعادة تفسير القلق على أنه حماس", definition: md`Relabelling pre-speech arousal as excitement ("I am excited") instead of trying to calm down (Brooks, 2014).`, lesson: "sp08-l03", category: "technical" },
  { id: "sp08-baseline", en: "Baseline", ar: "خط الأساس", definition: md`The Day 1 recordings and numbers that later recordings are compared with, under the same prompts and conditions.`, lesson: "sp08-l03", category: "pm" },
  { id: "sp08-floor-version", en: "Floor version", ar: "الحد الأدنى من التمرين", definition: md`The 5-minute minimum routine for bad days: two breaths, two chunks, one recorded framed answer, a log line.`, lesson: "sp08-l01", category: "pm" },
];

export default glossary;
