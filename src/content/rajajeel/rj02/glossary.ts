import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj02-salam", en: "The salam (Islamic greeting)", ar: "السلام عليكم", definition: md`"Peace be upon you." Starting it is recommended; returning it (وعليكم السلام) is an obligation. The fullest form adds ورحمة الله وبركاته.`, lesson: "rj02-l01", category: "institutional" },
  { id: "rj02-radd-salam", en: "Returning the salam", ar: "رد السلام", definition: md`Answering السلام عليكم with وعليكم السلام, equal to or fuller than the greeting. It comes before any other welcome word.`, lesson: "rj02-l01", category: "institutional" },
  { id: "rj02-hayyak", en: "Hayyak Allah (welcome)", ar: "حياك الله", definition: md`"May God give you life": the standard welcome to a visitor. Reply: الله يحييك. To a woman: حياج الله / الله يحييج.`, lesson: "rj02-l01", category: "institutional" },
  { id: "rj02-hala", en: "Hala (welcome)", ar: "هلا", definition: md`The everyday Kuwaiti welcome, often هلا والله or هلا وغلا. Reply: هلا بك or هلا فيك.`, lesson: "rj02-l01", category: "institutional" },
  { id: "rj02-hala-wa-ghala", en: "Hala wa ghala", ar: "هلا وغلا", definition: md`A warm welcome: "welcome, and you are dear". Reply: هلا وغلا فيك or هلا فيك.`, lesson: "rj02-l01", category: "institutional" },
  { id: "rj02-nawwart", en: "Nawwart (you have lit the place)", ar: "نورت", definition: md`Honours someone's arrival. Reply: النور نورك or منور بأهله.`, lesson: "rj02-l01", category: "institutional" },
  { id: "rj02-feminine-ch", en: "Kuwaiti feminine ending (-ch)", ar: "كاف المؤنث بالجيم (ـج)", definition: md`Kuwaiti marks the feminine "you" with ـج: شلونج، حياج الله، الله يحييج، عساج بخير.`, lesson: "rj02-l01", category: "institutional" },
  // l02
  { id: "rj02-shlonak", en: "Shlonak (how are you)", ar: "شلونك؟", definition: md`The core asking-after question. Reply: بخير الحمد لله، شلونك إنت؟`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-shakhbarak", en: "Shakhbarak (what is your news)", ar: "شخبارك؟", definition: md`Ritual asking-after, not a request for news. Reply: الحمد لله بخير، إنت شخبارك؟`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-asak-bkhair", en: "Asak bkhair (I hope you are well)", ar: "عساك بخير", definition: md`A warm wish, often from an elder. Reply: بخير الحمد لله، الله يسلمك, and return it.`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-sabah", en: "Morning greeting", ar: "صباح الخير / صباح النور", definition: md`Morning to about noon. صباح الخير is answered with صباح النور.`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-masa", en: "Evening greeting", ar: "مساء الخير / مساء النور", definition: md`Afternoon and evening. مساء الخير is answered with مساء النور.`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-fagdeenak", en: "Fagdeenak (we have missed you)", ar: "فاقدينك", definition: md`Said to someone not seen for a while. Reply: وأنا أكثر والله.`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-samooha", en: "Al-samooha (forgive me)", ar: "السموحة", definition: md`A short Kuwaiti apology, used for an absence, a late reply or a small slip.`, lesson: "rj02-l02", category: "institutional" },
  { id: "rj02-abshir", en: "Abshir (you have my word)", ar: "أبشر", definition: md`A Gulf promise to do what is asked; used for example in reply to لا تغيب.`, lesson: "rj02-l02", category: "institutional" },
  // l03
  { id: "rj02-musafaha", en: "Handshake", ar: "المصافحة", definition: md`Standing, right hand, face to face, a steady grip held a moment, with the greeting said at the same time.`, lesson: "rj02-l03", category: "institutional" },
  { id: "rj02-hab-al-ras", en: "Kissing the head", ar: "حب الراس", definition: md`Honour to parents, grandparents and senior elders; also a gesture of apology or reconciliation.`, lesson: "rj02-l03", category: "institutional" },
  { id: "rj02-khashm", en: "Nose greeting", ar: "الخشم", definition: md`Touching noses in greeting; used in some families, more among those of tribal background and across the Gulf. Return it if offered; do not initiate it.`, lesson: "rj02-l03", category: "institutional" },
  { id: "rj02-mahram", en: "Mahram", ar: "المحارم", definition: md`Close female relatives a man cannot marry (mother, grandmothers, sisters, aunts, daughters, nieces); physical greetings with them follow family custom. Cousins and in-laws are not mahram.`, lesson: "rj02-l03", category: "institutional" },
  { id: "rj02-hashma", en: "Modesty and propriety", ar: "الحشمة", definition: md`The value behind careful greetings with women, not naming a man's wife and not intruding: correct and warm at once.`, lesson: "rj02-l03", category: "institutional" },
  // l04
  { id: "rj02-tayamun", en: "Starting from the right", ar: "التيامن", definition: md`The Prophetic preference for starting with the right; shapes the coffee round and, in many houses, the greeting round.`, lesson: "rj02-l04", category: "institutional" },
  { id: "rj02-tal-omrak", en: "Tal omrak (may your life be long)", ar: "طال عمرك", definition: md`Respectful address to a senior official, a sheikh or an elder; common in greetings and requests.`, lesson: "rj02-l04", category: "institutional" },
  { id: "rj02-office-manager", en: "Office manager", ar: "مدير المكتب", definition: md`The person who manages a senior official's office and appointments; greet and thank him as part of every visit.`, lesson: "rj02-l04", category: "institutional" },
];

export default glossary;
