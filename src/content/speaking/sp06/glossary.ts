import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp06-big-idea", en: "Big idea (one-sentence message)", ar: "الفكرة الرئيسية (الرسالة في جملة واحدة)", definition: md`A full sentence stating your point of view and what is at stake; the one thing the audience should remember and repeat (Duarte).`, lesson: "sp06-l01", category: "pm" },
  { id: "sp06-audience-analysis", en: "Audience analysis", ar: "تحليل الجمهور", definition: md`Answering, before writing, who decides, what the audience knows, cares about and fears, what you want them to do and how much time they have.`, lesson: "sp06-l01", category: "pm" },
  { id: "sp06-curse-of-knowledge", en: "Curse of knowledge", ar: "لعنة المعرفة", definition: md`The difficulty of imagining not knowing what you know, which makes speakers overestimate how much the audience follows.`, lesson: "sp06-l01", category: "pm" },
  { id: "sp06-scqa", en: "SCQA", ar: "الوضع، التعقيد، السؤال، الإجابة", definition: md`Situation, Complication, Question, Answer: Minto's structure for a proposal; for senior listeners the answer can come first.`, lesson: "sp06-l01", category: "pm" },
  { id: "sp06-signpost", en: "Signpost", ar: "عبارة إرشادية (علامة انتقال)", definition: md`A spoken phrase that shows the structure: "There are three reasons. The first..." "To sum up..."`, lesson: "sp06-l01", category: "pm" },
  { id: "sp06-word-budget", en: "Word budget", ar: "ميزانية الكلمات", definition: md`Speaking minutes times your measured words per minute, divided across opening, points and close, with a buffer.`, lesson: "sp06-l01", category: "pm" },
  // l02
  { id: "sp06-hook", en: "Hook", ar: "افتتاحية جاذبة", definition: md`The first sentence or two that earns attention: the problem, a question, a short story, a sourced fact or a contrast.`, lesson: "sp06-l02", category: "pm" },
  { id: "sp06-serial-position", en: "Serial position effect (primacy and recency)", ar: "أثر الموقع التسلسلي (الأولية والحداثة)", definition: md`In list recall, items at the start and end are remembered best (Murdock, 1962); in talks, put the message at both edges.`, lesson: "sp06-l02", category: "pm" },
  { id: "sp06-narrative-transportation", en: "Narrative transportation", ar: "الانتقال السردي (الاندماج في القصة)", definition: md`Being absorbed in a story, which makes listeners more likely to adopt beliefs consistent with it (Green and Brock, 2000).`, lesson: "sp06-l02", category: "pm" },
  { id: "sp06-call-to-action", en: "Call to action", ar: "الدعوة إلى الفعل", definition: md`The specific thing you ask the audience to do after the talk: who, what and by when.`, lesson: "sp06-l02", category: "pm" },
  { id: "sp06-second-close", en: "Second close", ar: "الختام الثاني (بعد الأسئلة)", definition: md`A 10 to 20 second return to the message after Q&A, so the talk ends on your words rather than the last question.`, lesson: "sp06-l02", category: "pm" },
  // l03
  { id: "sp06-redundancy", en: "Redundancy principle", ar: "مبدأ التكرار الزائد", definition: md`A graphic with narration teaches better than the same graphic, narration and identical on-screen text (Mayer).`, lesson: "sp06-l03", category: "pm" },
  { id: "sp06-coherence", en: "Coherence principle", ar: "مبدأ الترابط (حذف الزوائد)", definition: md`People learn better when extraneous words, pictures and sounds are removed.`, lesson: "sp06-l03", category: "pm" },
  { id: "sp06-signalling", en: "Signalling principle", ar: "مبدأ الإشارة (إبراز الأهم)", definition: md`People learn better when cues highlight the essential material: colour, arrows, "look at the red bar".`, lesson: "sp06-l03", category: "pm" },
  { id: "sp06-assertion-evidence", en: "Assertion-evidence slide", ar: "شريحة الادعاء والدليل", definition: md`A slide with a full-sentence claim as the headline and visual evidence as the body, instead of bullets (Alley).`, lesson: "sp06-l03", category: "pm" },
  { id: "sp06-reading-deck", en: "Reading deck", ar: "عرض للقراءة (نسخة مرسلة)", definition: md`A version of the slides, or a note, written to stand alone when sent, separate from the light deck you present.`, lesson: "sp06-l03", category: "pm" },
  // l04
  { id: "sp06-task-repetition", en: "Task repetition", ar: "تكرار المهمة", definition: md`Repeating the same speaking task, which improves fluency and accuracy on the repeat (Bygate).`, lesson: "sp06-l04", category: "pm" },
  { id: "sp06-432", en: "4/3/2 technique", ar: "تقنية ٤/٣/٢", definition: md`Speaking on the same content for 4, then 3, then 2 minutes, ideally to different listeners (Maurice 1983, Nation 1989).`, lesson: "sp06-l04", category: "pm" },
  { id: "sp06-reappraisal", en: "Arousal reappraisal", ar: "إعادة تفسير التوتر (كحماس)", definition: md`Relabelling pre-performance arousal as excitement ("I am excited") rather than trying to calm down (Brooks, 2014).`, lesson: "sp06-l04", category: "pm" },
  { id: "sp06-cyclic-sighing", en: "Cyclic sighing", ar: "التنفس بالتنهد الدوري", definition: md`Two inhales through the nose followed by a long, slow exhale through the mouth; practised daily, it improved mood in a randomised study (Balban et al., 2023).`, lesson: "sp06-l04", category: "pm" },
  { id: "sp06-bluf", en: "BLUF (bottom line up front)", ar: "الخلاصة أولاً", definition: md`Stating the conclusion or request first, then the reason, then detail on request.`, lesson: "sp06-l04", category: "pm" },
  { id: "sp06-fillers-per-minute", en: "Fillers per minute", ar: "عدد كلمات الحشو في الدقيقة", definition: md`Count of um, uh, you know and similar in a recorded rehearsal divided by minutes spoken; a simple fluency measure to track.`, lesson: "sp06-l04", category: "pm" },
];

export default glossary;
