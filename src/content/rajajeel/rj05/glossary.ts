import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj05-mabrook", en: "Mabrook (congratulations, 'blessed')", ar: "مبروك", definition: md`The base congratulation for any good news; reply الله يبارك فيك.`, lesson: "rj05-l01", category: "institutional" },
  { id: "rj05-allah-yitammim", en: "May God complete it in goodness", ar: "الله يتمم عليكم بخير", definition: md`The wedding wish to the groom's family; reply آمين، الله يبارك فيك.`, lesson: "rj05-l01", category: "institutional" },
  { id: "rj05-birrafah", en: "With harmony and sons (traditional wedding wish)", ar: "بالرفاه والبنين", definition: md`An old Arab wedding wish still heard in Kuwait; some avoid it because of a narration that the Prophet discouraged it, preferring بارك الله لك وبارك عليك.`, lesson: "rj05-l01", category: "institutional" },
  { id: "rj05-ogbalak", en: "Ogbalak (may yours come next)", ar: "عقبالك", definition: md`Said back to a single guest at a wedding or graduation; reply إن شاء الله or الله يسمع منك. عقبال عيالك is said to a parent.`, lesson: "rj05-l01", category: "institutional" },
  { id: "rj05-milcha", en: "Milcha (marriage contract occasion)", ar: "الملچة", definition: md`The Kuwaiti name for the marriage contract (عقد القران) and its gathering, often separate from the wedding party.`, lesson: "rj05-l01", category: "institutional" },
  { id: "rj05-mabrook-ma-jakum", en: "Congratulations on what came to you (a birth)", ar: "مبروك ما جاكم", definition: md`Congratulation on a new baby; often pronounced ما ياكم in Kuwait. Reply الله يبارك فيك.`, lesson: "rj05-l01", category: "institutional" },
  { id: "rj05-yitrabba", en: "May he grow up in your honour", ar: "يتربى في عزكم", definition: md`Birth wish to the parents; تتربى for a girl. Reply آمين، الله يبارك فيك.`, lesson: "rj05-l01", category: "institutional" },
  // l02
  { id: "rj05-salamat", en: "Salamat (wishes of safety to the sick)", ar: "سلامات", definition: md`The everyday wish on hearing someone is ill; reply الله يسلمك.`, lesson: "rj05-l02", category: "institutional" },
  { id: "rj05-ma-tshoof-shar", en: "May you see no harm", ar: "ما تشوف شر", definition: md`Said to the sick or injured; fixed reply الشر ما يجيك.`, lesson: "rj05-l02", category: "institutional" },
  { id: "rj05-tahoor", en: "Tahoor (a purification, God willing)", ar: "طهور إن شاء الله", definition: md`From the hadith لا بأس، طهور إن شاء الله (al-Bukhari): illness as a purification from sins. Reply إن شاء الله.`, lesson: "rj05-l02", category: "institutional" },
  { id: "rj05-iyadat-almareedh", en: "Visiting the sick", ar: "عيادة المريض", definition: md`A recommended religious act and a social duty: short visits, prayers for recovery, help to the family.`, lesson: "rj05-l02", category: "institutional" },
  { id: "rj05-hamdillah-salama", en: "Praise God for your safe return", ar: "الحمد لله على السلامة", definition: md`Said after recovery or any return from travel; reply الله يسلمك.`, lesson: "rj05-l02", category: "institutional" },
  // l03
  { id: "rj05-azza", en: "Azza (condolence gathering)", ar: "العزاء", definition: md`The days (commonly three) when the bereaved family receives condolences, with separate announced times and places for men and women.`, lesson: "rj05-l03", category: "institutional" },
  { id: "rj05-adham-allah-ajrakum", en: "May God make your reward great", ar: "عظم الله أجركم", definition: md`The core condolence formula; reply أجرنا وأجركم.`, lesson: "rj05-l03", category: "institutional" },
  { id: "rj05-shakar-allah-saiak", en: "May God reward your effort", ar: "شكر الله سعيك", definition: md`The bereaved family's reply to condolences, especially to أحسن الله عزاكم and the combined formula.`, lesson: "rj05-l03", category: "institutional" },
  { id: "rj05-istirja", en: "Istirja (we belong to God and to Him we return)", ar: "إنا لله وإنا إليه راجعون", definition: md`Qur'anic words (al-Baqarah 2:156) said on hearing of a death or any loss.`, lesson: "rj05-l03", category: "institutional" },
  { id: "rj05-naai", en: "Obituary announcement", ar: "النعي", definition: md`The announcement of a death with the burial time and the place, days and hours of the عزاء; in newspapers, on social media and by WhatsApp.`, lesson: "rj05-l03", category: "institutional" },
  // l04
  { id: "rj05-mubarak-alshahar", en: "Blessed month to you", ar: "مبارك عليكم الشهر", definition: md`The Kuwaiti Ramadan greeting; reply علينا وعليكم.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-taqabbal-allah", en: "May God accept (it from us and from you)", ar: "تقبل الله منا ومنكم", definition: md`Said after prayers, iftar and at Eid; reply منا ومنكم.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-asakum-min-awwadah", en: "May you live to see it return", ar: "عساكم من عواده", definition: md`The Gulf Eid wish; common replies وإياكم or ومنكم.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-ghabga", en: "Ghabga (late Ramadan evening gathering)", ar: "الغبقة", definition: md`A late-evening meal and gathering in Ramadan between iftar and suhoor.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-gergean", en: "Gergean (mid-Ramadan children's night)", ar: "القرقيعان", definition: md`Around the 15th night of Ramadan, children go door to door singing and receive sweets and nuts.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-eidiya", en: "Eidiya (Eid money for children)", ar: "العيدية", definition: md`Money given to children at Eid, usually by older relatives.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-albait-alood", en: "The family's elder house", ar: "البيت العود", definition: md`The house of the grandparents or eldest relative, where the family gathers, especially on Eid.`, lesson: "rj05-l04", category: "institutional" },
  { id: "rj05-hajj-mabroor", en: "An accepted Hajj", ar: "حج مبرور", definition: md`Said to a returning pilgrim, often حج مبرور وذنب مغفور; reply تقبل الله منا ومنكم.`, lesson: "rj05-l04", category: "institutional" },
];

export default glossary;
