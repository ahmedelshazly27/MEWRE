import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj08-azeema", en: "Azeema (an invitation to a meal; the meal itself)", ar: "عزيمة", definition: md`An invitation, usually to lunch or dinner, and the hosted meal. عازمك: I am inviting you; معزوم: invited.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-tafaddal", en: "Tafaddal (please, come in, go ahead)", ar: "تفضل", definition: md`The all-purpose offer: come in, sit, take it, go first. Often a courtesy; answered تسلم.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-hayyak", en: "Hayyak (welcome)", ar: "حياك / حياك الله", definition: md`Welcome; also a light invitation (حياك عندنا). Reply: الله يحييك.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-courtesy-offer", en: "Courtesy offer", ar: "عزومة مجاملة", definition: md`An invitation said out of politeness, once and in passing, without a day or time; normally declined with thanks.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-murtabit", en: "Murtabit (I have a prior commitment)", ar: "مرتبط", definition: md`The usual short reason for declining an invitation: والله مرتبط.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-ma-ykhalif", en: "Ma ykhalif (all right, fine)", ar: "ما يخالف", definition: md`Kuwaiti and Gulf for "all right": accepts an insistence without fuss.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-gatta", en: "Gatta (pooling money)", ar: "قطة", definition: md`Everyone chips in for a shared expense, a trip or a gift; common among friends and colleagues.`, lesson: "rj08-l01", category: "institutional" },
  { id: "rj08-ibrar-almuqsim", en: "Ibrar al-muqsim (helping a man keep his oath)", ar: "إبرار المقسم", definition: md`Among the seven things the Prophet commanded (al-Bukhari and Muslim); why you let an elder who swore pay the bill.`, lesson: "rj08-l01", category: "institutional" },
  // l02
  { id: "rj08-dayf", en: "Dayf (guest)", ar: "الضيف", definition: md`The guest, whose comfort is the host's duty: «فليكرم ضيفه». The guest enters first and is served first.`, lesson: "rj08-l02", category: "institutional" },
  { id: "rj08-allah-ykhlif", en: "Allah ykhlif alaykum (thanks after a meal)", ar: "الله يخلف عليكم", definition: md`Said by a guest after eating in someone's home: may God replace what you spent. Reply: بالعافية.`, lesson: "rj08-l02", category: "institutional" },
  { id: "rj08-ma-yighla", en: "Ma yighla alayk (nothing is too dear for you)", ar: "ما يغلى عليك", definition: md`The giver's reply when the receiver protests ليش كلفت على نفسك؟`, lesson: "rj08-l02", category: "institutional" },
  { id: "rj08-hadiyya", en: "Hadiyya (gift)", ar: "هدية", definition: md`A gift; given with the right hand and played down (شي بسيط), and returned in kind over time.`, lesson: "rj08-l02", category: "institutional" },
  { id: "rj08-iyadat-almareed", en: "Iyadat al-mareed (visiting the sick)", ar: "عيادة المريض", definition: md`Visiting someone who is ill: a religious and social duty. Short, at a suitable time, with words of hope.`, lesson: "rj08-l02", category: "institutional" },
  // l03
  { id: "rj08-in-ma-alayk-amr", en: "Itha ma alayk amr (if it is no trouble)", ar: "إذا ما عليك أمر", definition: md`A Kuwaiti softener before a request.`, lesson: "rj08-l03", category: "institutional" },
  { id: "rj08-law-takarramt", en: "Law takarramt (if you would be so kind)", ar: "لو تكرمت", definition: md`A request formula, a step above لو سمحت in courtesy.`, lesson: "rj08-l03", category: "institutional" },
  { id: "rj08-tamur", en: "Tamur (at your command)", ar: "تامر", definition: md`Reply to a request or to عندي لك طلب: go ahead, I am at your service.`, lesson: "rj08-l03", category: "institutional" },
  { id: "rj08-ma-gassart", en: "Ma gassart (you did not fall short)", ar: "ما قصرت", definition: md`The basic thanks after someone has helped; reply ما سويت شي or واجبك.`, lesson: "rj08-l03", category: "institutional" },
  { id: "rj08-fazaa-help", en: "Fazaa (rallying to help)", ar: "الفزعة", definition: md`Turning up to help when needed; why a good request lets a man show his worth, and why you return help.`, lesson: "rj08-l03", category: "institutional" },
  // l04
  { id: "rj08-widdi", en: "Widdi (I would love to)", ar: "والله ودي", definition: md`The regret that opens a soft refusal: والله ودي، بس ...`, lesson: "rj08-l04", category: "institutional" },
  { id: "rj08-wasta", en: "Wasta (intercession, connections)", ar: "واسطة", definition: md`Using a person's standing to obtain something. Fair help is accepted; bypassing rules or other people's rights is improper.`, lesson: "rj08-l04", category: "institutional" },
  { id: "rj08-alsamooha", en: "Al-samooha (forgive me, excuse me)", ar: "السموحة", definition: md`The everyday Gulf apology. Reply: مسموح or ما صار شي.`, lesson: "rj08-l04", category: "institutional" },
  { id: "rj08-haggak-alay", en: "Haggak alay (I owe you, I was in the wrong)", ar: "حقك علي", definition: md`An apology that admits fault. Reply: ما صار إلا الخير or حصل خير.`, lesson: "rj08-l04", category: "institutional" },
  { id: "rj08-la-tizal", en: "La tiz'al (do not be upset)", ar: "لا تزعل", definition: md`Soothes someone upset with you. Reply: لا والله ما زعلت.`, lesson: "rj08-l04", category: "institutional" },
  { id: "rj08-allah-ysahhil", en: "Allah ysahhil (may God make it easy)", ar: "الله يسهل", definition: md`A blessing that closes a refusal; الله يسهل عليك is the polite way to decline a request for money.`, lesson: "rj08-l04", category: "institutional" },
];

export default glossary;
