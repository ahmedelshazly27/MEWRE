import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj09-mathal", en: "Mathal (proverb)", ar: "المثل (الأمثال)", definition: md`A short, fixed saying the community already knows, used to make a point in the voice of tradition.`, lesson: "rj09-l01", category: "institutional" },
  { id: "rj09-mithl-ma-yiguloon", en: "Mithl ma yigooloon (as they say)", ar: "مثل ما يقولون", definition: md`The usual way to introduce a proverb; also قالوا and الأولين قالوا.`, lesson: "rj09-l01", category: "institutional" },
  { id: "rj09-alrafeeq", en: "The companion before the road", ar: "الرفيق قبل الطريق", definition: md`Choose who you travel or work with before you choose the plan. Often paired with الجار قبل الدار.`, lesson: "rj09-l01", category: "institutional" },
  { id: "rj09-alsagr", en: "He who does not know the falcon grills it", ar: "اللي ما يعرف الصقر يشويه", definition: md`People who cannot recognise value waste it.`, lesson: "rj09-l01", category: "institutional" },
  { id: "rj09-mid-riyoolak", en: "Stretch your legs as far as your blanket", ar: "مد ريولك على قد لحافك", definition: md`Live and spend within your means.`, lesson: "rj09-l01", category: "institutional" },
  { id: "rj09-min-sadaha", en: "Whoever catches it feeds his children", ar: "من صادها عشى عياله", definition: md`The opportunity goes to whoever seizes it first.`, lesson: "rj09-l01", category: "institutional" },
  // l02
  { id: "rj09-aljood", en: "Generosity is from what you have", ar: "الجود من الموجود", definition: md`Generosity is measured by willingness to give what you have, not by wealth; the reply to a host's modest apology.`, lesson: "rj09-l02", category: "institutional" },
  { id: "rj09-alrjal-makhabir", en: "Men are substance, not looks", ar: "الرجال مخابر مو مناظر", definition: md`A man is judged by what he does when tested, not by his appearance or title. Wording varies.`, lesson: "rj09-l02", category: "institutional" },
  { id: "rj09-waad-alhur", en: "A free man's promise is a debt", ar: "وعد الحر دين عليه", definition: md`A promise must be delivered like a debt is repaid.`, lesson: "rj09-l02", category: "institutional" },
  { id: "rj09-kalam-allail", en: "Night talk is wiped out by the day", ar: "كلام الليل يمحوه النهار", definition: md`Promises made in the evening are forgotten by morning; often a teasing rebuke for an unkept promise.`, lesson: "rj09-l02", category: "institutional" },
  { id: "rj09-alain", en: "The eye does not rise above the eyebrow", ar: "العين ما تعلى على الحاجب", definition: md`A junior does not put himself above a senior; best said modestly about yourself.`, lesson: "rj09-l02", category: "institutional" },
  { id: "rj09-allah-ykather-khairak", en: "May God increase your bounty", ar: "الله يكثر خيرك", definition: md`Blessing to a host or giver; the reply to اعذرونا على التقصير is ما قصرتوا، الله يكثر خيركم.`, lesson: "rj09-l02", category: "institutional" },
  // l03
  { id: "rj09-salfa", en: "Salfa (story, piece of talk)", ar: "السالفة (السوالف)", definition: md`A story or piece of conversation; سولف means to chat or tell stories.`, lesson: "rj09-l03", category: "institutional" },
  { id: "rj09-tadri-shsar", en: "Tadri shsar? (do you know what happened?)", ar: "تدري شصار؟", definition: md`The standard opener of a story. Reply: لا، شصار؟`, lesson: "rj09-l03", category: "institutional" },
  { id: "rj09-ala-tari", en: "Ala tari (speaking of)", ar: "على طاري", definition: md`Links your story or topic to what was just said.`, lesson: "rj09-l03", category: "institutional" },
  { id: "rj09-alzubda", en: "Al-zubda (the gist)", ar: "الزبدة", definition: md`The gist or bottom line; from a listener, الزبدة؟ means get to the point.`, lesson: "rj09-l03", category: "institutional" },
  { id: "rj09-back-channel", en: "Back-channel responses", ar: "ردود المتابعة (صج؟، لا والله، ما شاء الله)", definition: md`Short listener responses that show attention and react to the content: surprise, joy, sympathy.`, lesson: "rj09-l03", category: "technical" },
  { id: "rj09-ya-haleelha", en: "Ya haleelha (how lovely those days were)", ar: "يا حليلها", definition: md`Fond or nostalgic exclamation, for example on hearing about the old days; also used with sympathy (يا حليله).`, lesson: "rj09-l03", category: "institutional" },
  // l04
  { id: "rj09-tagtaga", en: "Tagtaga (teasing)", ar: "الطقطقة", definition: md`Playful teasing among equals; verb يطقطق على.`, lesson: "rj09-l04", category: "institutional" },
  { id: "rj09-khalas-aad", en: "Khalas aad (that is enough now)", ar: "خلاص عاد", definition: md`Ends a round of teasing or a heated exchange; tone decides whether it is warm or cold.`, lesson: "rj09-l04", category: "institutional" },
  { id: "rj09-gheeba", en: "Gheeba (backbiting)", ar: "الغيبة", definition: md`Saying about an absent person what he would dislike, even if true (الحجرات 12).`, lesson: "rj09-l04", category: "institutional" },
  { id: "rj09-nameema", en: "Nameema (carrying tales)", ar: "النميمة", definition: md`Carrying words between people to cause trouble.`, lesson: "rj09-l04", category: "institutional" },
  { id: "rj09-almajalis-bilamana", en: "Gatherings are held in trust", ar: "المجالس بالأمانة", definition: md`What is said in a majlis is not repeated, recorded or posted. Narrated in Abu Dawud with a weak chain; used widely as a saying.`, lesson: "rj09-l04", category: "institutional" },
  { id: "rj09-sallu-ala-alnabi", en: "Sallu ala al-nabi (pray for the Prophet)", ar: "صلوا على النبي", definition: md`Phrase to calm a heated argument; reply اللهم صل وسلم عليه.`, lesson: "rj09-l04", category: "institutional" },
  { id: "rj09-alshyookh-abkhas", en: "The sheikhs know best", ar: "الشيوخ أبخص", definition: md`Well-known Kuwaiti saying deferring to the rulers' judgement, sincere or ironic depending on tone.`, lesson: "rj09-l04", category: "institutional" },
];

export default glossary;
