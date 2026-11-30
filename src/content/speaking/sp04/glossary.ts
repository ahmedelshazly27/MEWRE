import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "sp04-formulaic-sequence", en: "Formulaic sequence", ar: "التعبير الجاهز (المتتالية الصيغية)", definition: md`A multi-word string that is, or appears to be, stored and retrieved whole (Wray 2002), such as "as far as I can see".`, lesson: "sp04-l01", category: "pm" },
  { id: "sp04-lexical-chunk", en: "Lexical chunk", ar: "الكتلة المعجمية", definition: md`Everyday teaching term for a formulaic sequence: a phrase you learn and use as one unit.`, lesson: "sp04-l01", category: "pm" },
  { id: "sp04-formulator", en: "Formulator (Levelt)", ar: "مرحلة الصياغة", definition: md`The stage of speech production that selects words and builds grammar, between conceptualising and articulating. Slow and attention-hungry in a second language.`, lesson: "sp04-l01", category: "pm" },
  { id: "sp04-working-memory", en: "Working memory", ar: "الذاكرة العاملة", definition: md`The small, temporary mental workspace used to hold and manipulate information while speaking. Stress takes a share of it.`, lesson: "sp04-l01", category: "pm" },
  { id: "sp04-time-buyer", en: "Time-buying phrase", ar: "عبارة كسب الوقت", definition: md`A composed phrase that fills the first seconds after a hard question while you choose a structure.`, lesson: "sp04-l01", category: "pm" },
  { id: "sp04-signposting", en: "Signposting", ar: "العبارات الإرشادية (الدلالية)", definition: md`Phrases that tell the listener where you are in an answer: "There are two reasons", "The second point is", "So, to sum up".`, lesson: "sp04-l01", category: "pm" },
  // l02
  { id: "sp04-face", en: "Face", ar: "ماء الوجه (الصورة الاجتماعية)", definition: md`The public self-image a person wants to keep. Brown and Levinson split it into positive face (to be approved of) and negative face (not to be imposed on).`, lesson: "sp04-l02", category: "pm" },
  { id: "sp04-fta", en: "Face-threatening act", ar: "الفعل المهدد لماء الوجه", definition: md`A speech act, such as disagreeing or requesting, that risks the listener's face and is usually softened by politeness strategies.`, lesson: "sp04-l02", category: "pm" },
  { id: "sp04-hedge", en: "Hedge", ar: "أداة التحوّط (التلطيف)", definition: md`A word or phrase that lowers the force of a claim: "probably", "it seems", "my estimate is".`, lesson: "sp04-l02", category: "pm" },
  { id: "sp04-booster", en: "Booster", ar: "أداة التوكيد", definition: md`A word or phrase that raises the force of a claim: "clearly", "I'm confident that", "the data shows".`, lesson: "sp04-l02", category: "pm" },
  { id: "sp04-calibration", en: "Calibrated assertion", ar: "التأكيد المتناسب مع الدليل", definition: md`Stating a claim exactly as strongly as the evidence allows: assert facts, hedge estimates once, date what is unknown.`, lesson: "sp04-l02", category: "pm" },
  { id: "sp04-understatement", en: "Understatement", ar: "التهوين (التعبير المخفف)", definition: md`Saying something more mildly than meant. In British English, "I'm not sure that's quite right" can be firm disagreement.`, lesson: "sp04-l02", category: "pm" },
  // l03
  { id: "sp04-nominalisation", en: "Nominalisation", ar: "التحويل إلى اسم (المصدرية)", definition: md`An action turned into a noun ("make a decision" for "decide"). Heavier to say and to understand.`, lesson: "sp04-l03", category: "pm" },
  { id: "sp04-filler", en: "Filler", ar: "الحشو الصوتي", definition: md`A sound such as "uh" or "um" that signals a coming delay (Clark and Fox Tree 2002).`, lesson: "sp04-l03", category: "pm" },
  { id: "sp04-verbal-tic", en: "Verbal tic", ar: "اللازمة الكلامية", definition: md`A word used out of habit with no meaning in context: "basically", "actually", "you know", "like".`, lesson: "sp04-l03", category: "pm" },
  { id: "sp04-filler-rate", en: "Filler rate", ar: "معدل الحشو في الدقيقة", definition: md`Fillers and tics counted on a recording divided by minutes spoken; a personal progress measure.`, lesson: "sp04-l03", category: "pm" },
  // l04
  { id: "sp04-idiom", en: "Idiom", ar: "التعبير الاصطلاحي", definition: md`A fixed expression whose meaning cannot be worked out from its words, such as "up in the air".`, lesson: "sp04-l04", category: "pm" },
  { id: "sp04-elf", en: "English as a lingua franca", ar: "الإنجليزية لغةً مشتركة", definition: md`English used between speakers who have different first languages, the normal case in international meetings.`, lesson: "sp04-l04", category: "pm" },
  { id: "sp04-l1-transfer", en: "First-language transfer", ar: "التداخل اللغوي من اللغة الأم", definition: md`Carrying a pattern from your first language into English, such as "discuss about" or "explain me".`, lesson: "sp04-l04", category: "pm" },
  { id: "sp04-phrase-bank", en: "Phrase bank", ar: "بنك العبارات الشخصي", definition: md`A curated list of chunks you want to use, each stored with situation, example and register, reviewed by retrieval.`, lesson: "sp04-l04", category: "pm" },
  { id: "sp04-retrieval-practice", en: "Retrieval practice", ar: "التدرّب بالاسترجاع", definition: md`Recalling from memory instead of rereading; strengthens learning more (Roediger and Karpicke 2006).`, lesson: "sp04-l04", category: "pm" },
  { id: "sp04-432", en: "4/3/2 technique", ar: "تقنية ٤/٣/٢", definition: md`Giving the same talk to three new listeners in 4, 3 and 2 minutes to build fluency (Nation 1989).`, lesson: "sp04-l04", category: "pm" },
];

export default glossary;
