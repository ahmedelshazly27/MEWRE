import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "rj01-ulum-alrajajeel", en: "Ulum al-rajajeel (the unwritten code of men's conduct)", ar: "علوم الرجاجيل", definition: md`The customs and conduct a man is expected to know and show among people: greeting, replying, serving, respecting elders, helping and keeping his word.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-karam", en: "Karam (generosity, hospitality)", ar: "الكرم", definition: md`Generosity and hospitality: serving every visitor, insisting on giving, welcoming warmly.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-muruah", en: "Muruah (decency, self-respect)", ar: "المروءة", definition: md`Decency and self-respect: doing what a decent man does even when no one is watching.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-shahama", en: "Shahama (gallantry)", ar: "الشهامة", definition: md`Gallantry: stepping in for someone who needs help or is being wronged.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-ihtiram-alkabeer", en: "Respect for elders", ar: "احترام الكبير", definition: md`Respect for elders and for rank: standing for them, greeting and serving them first, not interrupting them.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-silat-alrahim", en: "Silat al-rahim (keeping ties of kinship)", ar: "صلة الرحم", definition: md`Maintaining ties with relatives through visits, calls and presence at occasions; a religious duty as well as a social one.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-fazaa", en: "Fazaa (rallying to help)", ar: "الفزعة", definition: md`Turning up to help, often collectively, when someone needs hands: weddings, funerals, moves, crises.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-hashma", en: "Hashma (modesty, propriety, restraint)", ar: "الحشمة", definition: md`Modesty and restraint in dress, speech and behaviour, including discretion about the women of a family and deference to elders.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-wafa", en: "Keeping your word", ar: "الوفاء بالكلمة", definition: md`Delivering what you promised; a word such as أبشر is a commitment.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-eib", en: "Eib (shameful, not done)", ar: "عيب", definition: md`The core word of social disapproval: something a decent person does not do. Often said quietly, or with ما يصير.`, lesson: "rj01-l01", category: "institutional" },
  { id: "rj01-abshir", en: "Abshir (consider it done)", ar: "أبشر", definition: md`The standard positive reply to a request; a promise to deliver.`, lesson: "rj01-l01", category: "institutional" },
  // l02
  { id: "rj01-sadr-almajlis", en: "Sadr al-majlis (the seats of honour)", ar: "صدر المجلس", definition: md`The head of the room, usually facing the entrance, reserved for elders and honoured guests.`, lesson: "rj01-l02", category: "institutional" },
  { id: "rj01-majlis", en: "Majlis (sitting room, gathering)", ar: "المجلس", definition: md`A sitting room for receiving guests, or the gathering held in it; the diwaniya is the Kuwaiti institution of the men's majlis.`, lesson: "rj01-l02", category: "institutional" },
  { id: "rj01-hab-alras", en: "Kissing the head of an elder", ar: "حب الراس", definition: md`Kissing the head of a father, grandfather or senior relative as a sign of respect; practice varies by family.`, lesson: "rj01-l02", category: "institutional" },
  { id: "rj01-taamroon", en: "Taamroon ala shay? (the leaving question)", ar: "تامرون على شي؟", definition: md`Said by a guest when leaving: is there anything you need from me? The host replies سلامتك.`, lesson: "rj01-l02", category: "institutional" },
  // l03
  { id: "rj01-kunya", en: "Kunya (honorific name)", ar: "الكنية (بو فلان، أم فلان)", definition: md`بو (أبو) or أم plus a son's name, usually the eldest; how Kuwaiti men honour and address one another.`, lesson: "rj01-l03", category: "institutional" },
  { id: "rj01-ya-ammi", en: "Ya ammi (address to an older man)", ar: "يا عمي", definition: md`Respectful address to an older man, including one who is not a relative.`, lesson: "rj01-l03", category: "institutional" },
  { id: "rj01-tal-omrak", en: "Tal omrak (may your life be long)", ar: "طال عمرك", definition: md`Respectful address to a senior person or official; used widely in the Gulf in formal and semi-formal settings.`, lesson: "rj01-l03", category: "institutional" },
  { id: "rj01-alahal", en: "Al-ahal (the family, the household)", ar: "الأهل", definition: md`Used to ask after a man's wife and household without naming her: شلون الأهل؟`, lesson: "rj01-l03", category: "institutional" },
  // l04
  { id: "rj01-diwaniya", en: "Diwaniya", ar: "الديوانية", definition: md`A reception room, usually attached to a house, and the regular gathering of men in it; a social, informational and at times political institution in Kuwait.`, lesson: "rj01-l04", category: "institutional" },
  { id: "rj01-dawawin-alithnain", en: "The Monday diwaniyas", ar: "دواوين الاثنين", definition: md`Gatherings in late 1989 and early 1990 that called for the restoration of the National Assembly suspended in 1986.`, lesson: "rj01-l04", category: "institutional" },
  { id: "rj01-paired-turns", en: "Paired turns (adjacency pairs)", ar: "الأدوار المتلازمة في الحوار (التحية وردها)", definition: md`A first part of talk (greeting, thanks, blessing) that makes a specific reply expected; a missing reply is noticed.`, lesson: "rj01-l04", category: "technical" },
];

export default glossary;
