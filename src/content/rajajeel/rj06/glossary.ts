import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj06-wallah", en: "Wallah (by God; honestly)", ar: "والله", definition: md`The most common emphatic word: emphasis or sincerity in daily talk (والله ما أدري), agreement in إي والله, and "really?" as a question.`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-laghw-alyameen", en: "Laghw al-yameen (the habitual, unintended oath)", ar: "لغو اليمين", definition: md`The casual والله of ordinary speech, which the Qur'an (2:225, 5:89) does not hold against a person; distinct from a deliberate oath.`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-sij", en: "Sij (true; really?)", ar: "صج", definition: md`Kuwaiti for صدق: صج كلامك (you are right); صج؟ (really?).`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-tamm", en: "Tamm (done, agreed)", ar: "تم", definition: md`Quick, casual agreement; natural with peers and in WhatsApp, too casual for elders and seniors.`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-yseer", en: "Yseer (that works) / ma yseer (not right)", ar: "يصير / ما يصير", definition: md`يصير answers "can we...?"; ما يصير means "that is not acceptable" or "not the done thing".`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-ala-rasi", en: "Ala rasi (on my head: gladly)", ar: "على راسي", definition: md`A warm, honouring yes to a request. Reply: تسلم، ما تقصر.`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-min-uyuni", en: "Min uyuni (from my eyes: gladly)", ar: "من عيوني", definition: md`A warm yes to a request. Reply: تسلم عيونك.`, lesson: "rj06-l01", category: "institutional" },
  { id: "rj06-wala-yhimmak", en: "Wala yhimmak (do not worry about it)", ar: "ولا يهمك", definition: md`Reassurance after an apology or a thanks. Reply: تسلم.`, lesson: "rj06-l01", category: "institutional" },
  // l02
  { id: "rj06-law-tkarramt", en: "Law tkarramt (if you would be so generous)", ar: "لو تكرمت", definition: md`An honorific "please", for elders and officials; more honouring than لو سمحت.`, lesson: "rj06-l02", category: "institutional" },
  { id: "rj06-ma-alaik-amr", en: "Itha ma alaik amr (if it is no imposition)", ar: "إذا ما عليك أمر", definition: md`A softener for asking a favour of someone you respect. Reply: أبشر، ما علي أمر.`, lesson: "rj06-l02", category: "institutional" },
  { id: "rj06-alsmooha", en: "Al-smooha (sorry, excuse me)", ar: "السموحة", definition: md`The everyday Kuwaiti apology for small things. Reply: مسموح or ما صار شي.`, lesson: "rj06-l02", category: "institutional" },
  { id: "rj06-shdaawa", en: "Shdaawa (come on! what is all this!)", ar: "شدعوة", definition: md`Warm protest or surprise: at a gift, an excessive apology, something out of proportion.`, lesson: "rj06-l02", category: "institutional" },
  { id: "rj06-ya-haleela", en: "Ya haleela (bless him; aww)", ar: "يا حليله", definition: md`Tender affection or gentle pity, said about someone: a child, an old man, someone in a small misfortune. Changes with the person: يا حليلها، يا حليلهم.`, lesson: "rj06-l02", category: "institutional" },
  { id: "rj06-asa-ma-shar", en: "Asa ma shar (I hope nothing is wrong)", ar: "عسى ما شر", definition: md`Said when someone looks worried or calls at an odd hour. Reply: خير إن شاء الله.`, lesson: "rj06-l02", category: "institutional" },
  { id: "rj06-allah-yeenak", en: "Allah yeenak (may God help you)", ar: "الله يعينك", definition: md`Sympathy for someone carrying a burden. Reply: آمين، الله يسلمك.`, lesson: "rj06-l02", category: "institutional" },
  // l03
  { id: "rj06-fadaitak", en: "Fadaitak (may I be your ransom)", ar: "فديتك", definition: md`An affectionate address in close circles of friends and family; too familiar for seniors you do not know well.`, lesson: "rj06-l03", category: "institutional" },
  { id: "rj06-yuba", en: "Yuba (reverse address: father to child)", ar: "يبه", definition: md`In many Kuwaiti families a father calls his child يبه ("father") as affection. Reply: سم يبه.`, lesson: "rj06-l03", category: "institutional" },
  { id: "rj06-wayed", en: "Wayed (a lot, very)", ar: "وايد", definition: md`The Kuwaiti word for كثير or جداً: وايد زين.`, lesson: "rj06-l03", category: "institutional" },
  { id: "rj06-khosh", en: "Khosh (good, fine: before a noun)", ar: "خوش", definition: md`From Persian; placed before the noun: خوش رجال، خوش فكرة.`, lesson: "rj06-l03", category: "institutional" },
  { id: "rj06-maku", en: "Maku (there is not)", ar: "ماكو", definition: md`Kuwaiti (shared with Iraqi) for لا يوجد: ماكو مشكلة.`, lesson: "rj06-l03", category: "institutional" },
  { id: "rj06-dazz", en: "Dazz (send)", ar: "دز", definition: md`The everyday Kuwaiti verb for sending a file or message: دزلي الملف.`, lesson: "rj06-l03", category: "institutional" },
  // l04
  { id: "rj06-sam", en: "Sam (at your service: answering a call)", ar: "سم", definition: md`The respectful answer when a parent, elder or senior calls you or gives an instruction; سم طال عمرك to an official.`, lesson: "rj06-l04", category: "institutional" },
  { id: "rj06-diglossia", en: "Diglossia", ar: "الازدواجية اللغوية (الفصحى والعامية)", definition: md`Two varieties of one language used for different functions: formal Arabic for writing and formal settings, dialect for speech (Ferguson, 1959).`, lesson: "rj06-l04", category: "technical" },
  { id: "rj06-register", en: "Register", ar: "مستوى الخطاب", definition: md`The level of language chosen for a person and setting: peer, elder, official, written.`, lesson: "rj06-l04", category: "technical" },
];

export default glossary;
