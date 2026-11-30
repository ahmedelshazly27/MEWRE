import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj04-sahib-aldiwaniya", en: "Host of the diwaniya", ar: "صاحب الديوانية", definition: md`The man, or senior man of the family, who keeps the diwaniya and receives its visitors. Greeted first after the room.`, lesson: "rj04-l01", category: "institutional" },
  { id: "rj04-hayyak-allah", en: "Hayyak Allah (God give you life: welcome)", ar: "حياك الله", definition: md`The host's standard welcome. Reply: الله يحييك.`, lesson: "rj04-l01", category: "institutional" },
  { id: "rj04-nawwart", en: "Nawwart (you have lit up the place)", ar: "نورت", definition: md`Said to honour a visitor's arrival. Reply: النور نورك, or منورة بأهلها.`, lesson: "rj04-l01", category: "institutional" },
  { id: "rj04-dishdasha", en: "Dishdasha (men's long robe)", ar: "الدشداشة", definition: md`The Kuwaiti man's ankle-length robe; the expected dress in family diwaniyas and with elders.`, lesson: "rj04-l01", category: "institutional" },
  { id: "rj04-ghutra", en: "Ghutra and shmagh (head cloths)", ar: "الغترة والشماغ", definition: md`The white head cloth (غترة) and the red and white one (شماغ), worn with the عقال; whether they are worn to a diwaniya depends on the setting and age group.`, lesson: "rj04-l01", category: "institutional" },
  // l02
  { id: "rj04-sadr", en: "Sadr al-majlis (head of the room)", ar: "صدر المجلس", definition: md`The seats at the head of the room, usually facing the entrance, for elders and honoured guests.`, lesson: "rj04-l02", category: "institutional" },
  { id: "rj04-ghiba", en: "Ghiba (backbiting)", ar: "الغيبة", definition: md`Speaking of an absent person's faults; forbidden in Islam (al-Hujurat 49:12) and avoided in the majlis.`, lesson: "rj04-l02", category: "institutional" },
  { id: "rj04-majalis-amana", en: "Al-majalis bil-amana (gatherings are a trust)", ar: "المجالس بالأمانة", definition: md`A widely used saying: what is said in a gathering is not to be repeated or published.`, lesson: "rj04-l02", category: "institutional" },
  { id: "rj04-labbeih", en: "Labbeih (at your service: answering a call)", ar: "لبيه", definition: md`A warm way to answer when someone calls your name; سم and نعم are also used.`, lesson: "rj04-l02", category: "institutional" },
  { id: "rj04-yarhamuk", en: "Yarhamuk Allah (reply to a sneeze)", ar: "يرحمك الله", definition: md`Said to a man who sneezes and says الحمد لله; he replies يهديكم الله ويصلح بالكم.`, lesson: "rj04-l02", category: "institutional" },
  // l03
  { id: "rj04-dallah", en: "Dallah (coffee pot)", ar: "الدلة", definition: md`The Arabic coffee pot with a long beaked spout (plural دلال); often filled from a thermos flask today.`, lesson: "rj04-l03", category: "institutional" },
  { id: "rj04-finjan", en: "Finjan (coffee cup)", ar: "الفنجان", definition: md`The small handleless cup for Arabic coffee (plural فناجين); local pronunciations vary.`, lesson: "rj04-l03", category: "institutional" },
  { id: "rj04-hail", en: "Hail (cardamom)", ar: "الهيل", definition: md`Cardamom, the main flavour of Kuwaiti Arabic coffee; saffron (الزعفران) is often added.`, lesson: "rj04-l03", category: "institutional" },
  { id: "rj04-qahwaji", en: "Qahwaji (coffee server)", ar: "القهوجي", definition: md`The man who serves coffee in a diwaniya; in family diwaniyas the young men of the family often serve instead. Names vary by region.`, lesson: "rj04-l03", category: "institutional" },
  { id: "rj04-hazz-alfinjan", en: "Shaking the cup", ar: "هز الفنجان", definition: md`Rocking the empty cup gently side to side as you hand it back: enough, thank you. A still cup asks for more.`, lesson: "rj04-l03", category: "institutional" },
  { id: "rj04-tamr", en: "Tamr (dates)", ar: "التمر", definition: md`Dates served with Arabic coffee; a date, then a sip of the unsweetened coffee.`, lesson: "rj04-l03", category: "institutional" },
  { id: "rj04-saqi", en: "Saqi al-qawm akhiruhum shurban (the server drinks last)", ar: "ساقي القوم آخرهم شرباً", definition: md`Hadith in Sahih Muslim: the one who serves drinks after everyone else.`, lesson: "rj04-l03", category: "institutional" },
  // l04
  { id: "rj04-istikana", en: "Istikana (tea glass)", ar: "الاستكانة", definition: md`The small glass in which tea is served in Kuwait.`, lesson: "rj04-l04", category: "institutional" },
  { id: "rj04-bukhoor", en: "Bukhoor and oud (incense)", ar: "البخور والعود", definition: md`Scented wood chips or pastes (بخور) and agarwood (عود) burned on coals and carried round to honour guests.`, lesson: "rj04-l04", category: "institutional" },
  { id: "rj04-mabkhara", en: "Mabkhara (incense burner)", ar: "المبخرة", definition: md`The burner in which incense is carried round the room; local names vary.`, lesson: "rj04-l04", category: "institutional" },
  { id: "rj04-aqb-aloud", en: "Aqb al-oud ma fi qu'ood (after the oud, no sitting)", ar: "عقب العود ما في قعود", definition: md`Saying: once the incense has gone round, the visit is ending.`, lesson: "rj04-l04", category: "institutional" },
  { id: "rj04-salamtak", en: "Salamtak (only your safety: reply to the leaving question)", ar: "سلامتك", definition: md`The host's reply to تامرون على شي؟: nothing is needed but your safety. Answered with الله يسلمك.`, lesson: "rj04-l04", category: "institutional" },
  { id: "rj04-fi-aman-allah", en: "Fi aman Allah (in God's safety: farewell)", ar: "في أمان الله", definition: md`Farewell formula; answered with في أمان الله, في حفظ الله or الله يحفظك.`, lesson: "rj04-l04", category: "institutional" },
  { id: "rj04-ghabga", en: "Ghabga (Ramadan late-night meal)", ar: "الغبقة", definition: md`A late-evening meal or gathering held during Ramadan nights, between iftar and suhoor.`, lesson: "rj04-l04", category: "institutional" },
];

export default glossary;
