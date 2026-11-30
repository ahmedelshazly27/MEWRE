import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp05-impromptu", en: "Impromptu speaking", ar: "الحديث الارتجالي", definition: md`Speaking without preparation of the specific content, as when answering an unexpected question.`, lesson: "sp05-l01", category: "pm" },
  { id: "sp05-levelt-model", en: "Levelt's model of speaking", ar: "نموذج ليفلت لإنتاج الكلام", definition: md`Speech as three stages, conceptualising, formulating and articulating, with self-monitoring (Levelt 1989).`, lesson: "sp05-l01", category: "pm" },
  { id: "sp05-formulation", en: "Formulation", ar: "الصياغة اللغوية", definition: md`Finding the words and grammar for a message; less automatic in a second language.`, lesson: "sp05-l01", category: "pm" },
  { id: "sp05-working-memory", en: "Working memory", ar: "الذاكرة العاملة", definition: md`The limited mental workspace that holds and processes information in the moment; stress and L2 formulation both draw on it.`, lesson: "sp05-l01", category: "pm" },
  { id: "sp05-pause-then-frame", en: "Pause-then-frame", ar: "التوقف ثم التأطير", definition: md`This course's routine before an unexpected answer: pause, hold, frame, point first, land.`, lesson: "sp05-l01", category: "pm" },
  { id: "sp05-holding-line", en: "Holding line", ar: "عبارة كسب الوقت", definition: md`A short memorised opening that acknowledges the question and buys two or three seconds without filler.`, lesson: "sp05-l01", category: "pm" },
  { id: "sp05-bluf", en: "BLUF (bottom line up front)", ar: "الخلاصة أولاً", definition: md`Giving the answer or conclusion first, then the reasons and detail.`, lesson: "sp05-l01", category: "pm" },
  // l02
  { id: "sp05-false-premise", en: "False premise", ar: "مقدمة خاطئة", definition: md`A question built on an assumption that is not true ("Since the project has failed..."); correct it before answering.`, lesson: "sp05-l02", category: "pm" },
  { id: "sp05-false-dilemma", en: "False dilemma (either-or question)", ar: "ثنائية زائفة", definition: md`A question that offers only two options when the truth is neither or both.`, lesson: "sp05-l02", category: "pm" },
  { id: "sp05-loaded-question", en: "Loaded question", ar: "سؤال مُحمَّل", definition: md`A question with emotive or accusing wording ("wasting money"); restate it neutrally rather than repeating the loaded words.`, lesson: "sp05-l02", category: "pm" },
  { id: "sp05-bridging", en: "Bridging", ar: "الانتقال الجسري إلى الرسالة", definition: md`Moving from an answer to your key message with a linking phrase; honest only if you answer first.`, lesson: "sp05-l02", category: "pm" },
  { id: "sp05-equivocation", en: "Equivocation", ar: "المراوغة في الإجابة", definition: md`Vague or indirect answering, typically when every direct answer would have a cost (Bavelas and colleagues 1990).`, lesson: "sp05-l02", category: "pm" },
  { id: "sp05-dodge", en: "Dodge", ar: "التهرب من السؤال", definition: md`Answering a different question from the one asked; often missed by listeners, but costly to trust when noticed.`, lesson: "sp05-l02", category: "pm" },
  // l03
  { id: "sp05-hostile-question", en: "Hostile question", ar: "سؤال عدائي", definition: md`A question asked with anger or accusation; acknowledge the concern, not the accusation.`, lesson: "sp05-l03", category: "pm" },
  { id: "sp05-4r", en: "4R (respect, restate, reason, route)", ar: "الخطوات الأربع للاعتراض باحترام", definition: md`This course's structure for disagreeing with a senior person: support the goal, restate their view, one reason, a next step that leaves them the decision.`, lesson: "sp05-l03", category: "pm" },
  { id: "sp05-rapoport-rules", en: "Rapoport's rules", ar: "قواعد رابوبورت", definition: md`Before criticising a view, restate it fairly, note agreements and what you learned (as set out by Dennett 2013).`, lesson: "sp05-l03", category: "pm" },
  { id: "sp05-interruption", en: "Interruption", ar: "المقاطعة", definition: md`Taking the floor while someone else is speaking; yield to seniors and return with a bridge, hold the floor politely with peers.`, lesson: "sp05-l03", category: "pm" },
  // l04
  { id: "sp05-paraphrase", en: "Paraphrase (of a question)", ar: "إعادة صياغة السؤال", definition: md`Restating the question in neutral words before answering, for the room's benefit and your own thinking time.`, lesson: "sp05-l04", category: "pm" },
  { id: "sp05-murder-board", en: "Murder board", ar: "جلسة استجواب تدريبية", definition: md`A rehearsal in which colleagues play hostile questioners before a high-stakes briefing or hearing.`, lesson: "sp05-l04", category: "pm" },
  { id: "sp05-seed-question", en: "Seed question", ar: "سؤال تمهيدي", definition: md`A question you prepare and ask yourself when the audience is silent ("A question I'm often asked is...").`, lesson: "sp05-l04", category: "pm" },
  { id: "sp05-closing-message", en: "Closing message", ar: "الرسالة الختامية", definition: md`A 20 to 30 second final statement after the last question, so the session ends on your point.`, lesson: "sp05-l04", category: "pm" },
  { id: "sp05-panel", en: "Panel discussion", ar: "جلسة نقاش (بانل)", definition: md`A moderated discussion among several speakers; answers should be one point in 60 to 90 seconds.`, lesson: "sp05-l04", category: "pm" },
];

export default glossary;
