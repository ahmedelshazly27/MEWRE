import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj10-wakeel", en: "Wakeel (undersecretary)", ar: "الوكيل", definition: md`The most senior civil servant in a ministry under the minister; a وكيل مساعد (assistant undersecretary) heads a sector. Addressed in speech as طال عمرك.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-office-manager", en: "Office manager", ar: "مدير المكتب", definition: md`The official who runs a senior's office and diary. Greet him properly on the way in and thank him on the way out.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-iyadat-almareedh", en: "Visiting the sick", ar: "عيادة المريض", definition: md`Visiting someone who is ill, at home or in hospital: a religious recommendation and a social duty. Short, warm, with the fixed formulas and a dua.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-salamat", en: "Salamat (get well)", ar: "سلامات", definition: md`The standard opening to someone who is ill. Reply: الله يسلمك.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-ma-tshoof-shar", en: "Ma tshoof shar (may you see no harm)", ar: "ما تشوف شر", definition: md`Wish to a sick person or one who has had a mishap. Reply: الشر ما يجيك.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-tahoor", en: "Tahoor in sha Allah (may it purify you)", ar: "طهور إن شاء الله", definition: md`From the Prophet's words to a sick man (al-Bukhari): may the illness be a purification from sins. Reply: إن شاء الله، الله يسلمك.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-azaa", en: "Azaa (condolence gathering)", ar: "العزاء", definition: md`The days (commonly three) when the family receives condolences, usually separately for men and women, at a diwaniya, house or hall named in the obituary.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-adham-allah-ajrakum", en: "Adham Allah ajrakum (the condolence formula)", ar: "عظم الله أجركم", definition: md`May God make your reward great: the core condolence formula, often with وأحسن عزاكم وغفر لميتكم. Reply: شكر الله سعيك.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-shakar-allah-saeek", en: "Shakar Allah saeek (the reply to condolences)", ar: "شكر الله سعيك", definition: md`May God reward your effort (in coming): the family's reply to عظم الله أجركم. Alternatives: أجرنا وأجرك، جزاك الله خير.`, lesson: "rj10-l01", category: "institutional" },
  { id: "rj10-istirja", en: "Istirja' (the words on hearing of a death)", ar: "إنا لله وإنا إليه راجعون", definition: md`Al-Baqara 156: said on hearing of a death or a loss.`, lesson: "rj10-l01", category: "institutional" },
  // l02
  { id: "rj10-malcha", en: "Malcha (marriage contract gathering)", ar: "الملچة (الملكة)", definition: md`The gathering for the marriage contract, often held before the wedding night.`, lesson: "rj10-l02", category: "institutional" },
  { id: "rj10-bilrafa", en: "Bil-rafa wal-baneen (wedding congratulation)", ar: "بالرفاه والبنين", definition: md`An old congratulation to a groom. Some prefer the Prophetic بارك الله لك وبارك عليك وجمع بينكما في خير.`, lesson: "rj10-l02", category: "institutional" },
  { id: "rj10-ugbalak", en: "Ugbalak (may yours be next)", ar: "عقبالك", definition: md`A blessing wishing the same happy occasion on you; to a married man, عقبال عيالك. Reply: الله يسمع منك or إن شاء الله.`, lesson: "rj10-l02", category: "institutional" },
  { id: "rj10-hazz-alfinjan", en: "Shaking the coffee cup", ar: "هز الفنجان", definition: md`Gently shaking the small coffee cup side to side when handing it back, to say you have had enough.`, lesson: "rj10-l02", category: "institutional" },
  { id: "rj10-bait-alood", en: "Bait al-ood (the senior family house)", ar: "البيت العود", definition: md`The family's senior house, often the grandparents', where Friday lunches and the first Eid visit take place.`, lesson: "rj10-l02", category: "institutional" },
  { id: "rj10-dayma", en: "Dayma (may it last)", ar: "دايمة", definition: md`Said by a guest after a meal or coffee: may this generosity last. Common reply: دامت أيامك (varies by family).`, lesson: "rj10-l02", category: "institutional" },
  // l03
  { id: "rj10-eidiya", en: "Eidiya (Eid money)", ar: "العيدية", definition: md`Money given to the children of the family on Eid, usually in new notes.`, lesson: "rj10-l03", category: "institutional" },
  { id: "rj10-min-awadah", en: "Asakum min awadah (may you see it return)", ar: "عساكم من عواده", definition: md`The classic Gulf Eid wish. Reply: ومن عواده, or وإياكم.`, lesson: "rj10-l03", category: "institutional" },
  { id: "rj10-min-alayideen", en: "Min al-ayideen (Eid wish)", ar: "من العايدين", definition: md`Short for من العايدين والفايزين. Reply: ومن الفايزين.`, lesson: "rj10-l03", category: "institutional" },
  { id: "rj10-taqabbal-allah", en: "Taqabbal Allah minna wa minkum", ar: "تقبل الله منا ومنكم", definition: md`May God accept (our worship) from us and from you: said after prayer, at the end of Ramadan and at Eid. Reply: منا ومنكم.`, lesson: "rj10-l03", category: "institutional" },
  { id: "rj10-hajj-mabroor", en: "Hajj mabroor (to a returning pilgrim)", ar: "حج مبرور وسعي مشكور", definition: md`Said to a pilgrim back from Hajj. Reply: الله يتقبل منا ومنك. For Umrah, say تقبل الله منك.`, lesson: "rj10-l03", category: "institutional" },
  { id: "rj10-reply-system", en: "The reply system", ar: "نظام الردود", definition: md`Every formula has a reply; return the blessing from the same root; return the question; reply equal or better.`, lesson: "rj10-l03", category: "institutional" },
];

export default glossary;
