import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj03-mashkoor", en: "Mashkoor (thanks)", ar: "مشكور", definition: md`The everyday Kuwaiti thanks; feminine مشكورة, plural مشكورين. Reply: العفو, تدلل or ما سويت شي.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-yaateek-alafya", en: "Yaateek al-afya (may God give you health)", ar: "يعطيك العافية", definition: md`Recognises effort and also closes conversations politely. Reply: الله يعافيك, never العفو.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-ma-qassart", en: "Ma qassart (you did not fall short)", ar: "ما قصرت", definition: md`The strongest everyday thanks for a real favour. Reply: ما سويت شي or هذا واجبك.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-ma-sawweit-shay", en: "Ma sawweit shay (I did nothing)", ar: "ما سويت شي", definition: md`The modest reply that denies a favour was owed.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-wajbak", en: "Wajbak (it is your due)", ar: "هذا واجبك / واجبك", definition: md`Reply to thanks saying the favour was the other person's right, so no thanks are owed.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-tidallal", en: "Tidallal (anything for you)", ar: "تدلل", definition: md`A warm Kuwaiti and Gulf you're welcome, literally be pampered.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-taslam", en: "Taslam (may you be kept safe)", ar: "تسلم / تسلم إيدك", definition: md`Thanks for a personal kindness, or with إيدك for something made by hand. Reply: الله يسلمك.`, lesson: "rj03-l01", category: "institutional" },
  { id: "rj03-allah-ykhalleek", en: "Allah ykhalleek (may God keep you)", ar: "الله يخليك", definition: md`Warm thanks, returned as الله يخليك or ويخليك; before a request it means please.`, lesson: "rj03-l01", category: "institutional" },
  // l02
  { id: "rj03-allah-yahfathak", en: "Allah yahfathak (may God protect you)", ar: "الله يحفظك", definition: md`A blessing used as thanks and farewell, returned with the same words; the safe fallback reply.`, lesson: "rj03-l02", category: "institutional" },
  { id: "rj03-jazak-allah", en: "Jazak Allah khair (may God reward you)", ar: "جزاك الله خير", definition: md`Religious thanks; a hadith in al-Tirmidhi calls it the fullest praise. Reply: وإياك (وإياكم).`, lesson: "rj03-l02", category: "institutional" },
  { id: "rj03-bayyadh-allah-wajhak", en: "Bayyadh Allah wajhak (may God whiten your face)", ar: "بيض الله وجهك", definition: md`Thanks for a deed that honoured you or your family; the white face is honour. Reply: الله يبيض وجهك.`, lesson: "rj03-l02", category: "institutional" },
  { id: "rj03-yarham-waldeik", en: "Allah yarham waldeik (God have mercy on your parents)", ar: "الله يرحم والديك", definition: md`A prayer elders often give a young man who served or helped them. Reply: ويرحم والديك or ووالديك.`, lesson: "rj03-l02", category: "institutional" },
  { id: "rj03-yardha-aleik", en: "Allah yardha aleik (may God be pleased with you)", ar: "الله يرضى عليك", definition: md`A blessing from parents and elders to the young; answered with آمين and a blessing, not returned.`, lesson: "rj03-l02", category: "institutional" },
  { id: "rj03-wiyyak", en: "Wiyyak (and you too)", ar: "وإياك", definition: md`Reply to prayers for reward or success (جزاك الله خير، الله يوفقك).`, lesson: "rj03-l02", category: "institutional" },
  // l03
  { id: "rj03-mashallah", en: "Ma sha Allah (what God has willed)", ar: "ما شاء الله", definition: md`Said with admiration so that praise reads as a blessing and not envy; from al-Kahf 18:39.`, lesson: "rj03-l03", category: "institutional" },
  { id: "rj03-tabarak-allah", en: "Tabarak Allah (blessed is God)", ar: "تبارك الله", definition: md`Used with or instead of ما شاء الله when admiring a person or thing.`, lesson: "rj03-l03", category: "institutional" },
  { id: "rj03-alain", en: "The evil eye", ar: "العين", definition: md`Harm believed to come from admiration mixed with envy; the reason compliments are wrapped in blessings.`, lesson: "rj03-l03", category: "institutional" },
  { id: "rj03-yihannik", en: "Allah yihannik fih (may you enjoy it)", ar: "الله يهنيك فيه", definition: md`Blessing on someone's new possession; reply الله يسلمك or تسلم.`, lesson: "rj03-l03", category: "institutional" },
  // l04
  { id: "rj03-naiman", en: "Naiman (may it be pleasant)", ar: "نعيماً", definition: md`Said after a haircut, shave or shower. Reply: ينعم عليك (الله ينعم عليك).`, lesson: "rj03-l04", category: "institutional" },
  { id: "rj03-sahha", en: "Sahha (health)", ar: "صحة", definition: md`Said to someone who has just eaten or drunk. Reply: على قلبك.`, lesson: "rj03-l04", category: "institutional" },
  { id: "rj03-bilafya", en: "Bil-afya (with health)", ar: "بالعافية", definition: md`Said by the host as you eat or finish, and as a reply to thanks for food. Reply: الله يعافيك.`, lesson: "rj03-l04", category: "institutional" },
  { id: "rj03-tashmeet", en: "Blessing the sneezer", ar: "تشميت العاطس (يرحمك الله)", definition: md`The fixed formula: الحمد لله, then يرحمك الله, then يهديكم الله ويصلح بالكم.`, lesson: "rj03-l04", category: "institutional" },
];

export default glossary;
