import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl24-hammurabi-code", en: "Code of Hammurabi", ar: "شريعة حمورابي", definition: md`About 282 laws set up on a stone stele by King Hammurabi of Babylon around 1754 BCE; one of the oldest and most complete surviving law collections.`, lesson: "pl24-l01", category: "institutional" },
  { id: "pl24-lex-talionis", en: "Lex talionis (an eye for an eye)", ar: "مبدأ العين بالعين (القصاص)", definition: md`The principle that punishment should match the harm and no more; in Islamic law, qisas, with the option of compensation or forgiveness.`, lesson: "pl24-l01", category: "institutional" },
  { id: "pl24-twelve-tables", en: "Twelve Tables", ar: "الألواح الاثنا عشر", definition: md`Rome's first written law (about 451 to 450 BCE), published in the Forum after plebeian demands.`, lesson: "pl24-l01", category: "institutional" },
  { id: "pl24-corpus-juris", en: "Corpus Juris Civilis", ar: "مدونة جستنيان (مجموعة القانون المدني)", definition: md`Justinian's compilation of Roman law (529 to 534 CE): Code, Digest, Institutes and later Novels.`, lesson: "pl24-l01", category: "institutional" },
  { id: "pl24-codification", en: "Codification", ar: "التقنين", definition: md`Restating a body of law as one systematic written code, as in Napoleon's Code civil (1804) or the Ottoman Majalla.`, lesson: "pl24-l01", category: "institutional" },
  // l02
  { id: "pl24-sharia", en: "Sharia", ar: "الشريعة", definition: md`The divine law or path as Muslims understand it.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-fiqh", en: "Fiqh", ar: "الفقه", definition: md`Islamic jurisprudence: the scholars' human understanding of the sharia, organised in schools.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-usul-al-fiqh", en: "Usul al-fiqh", ar: "أصول الفقه", definition: md`The principles and sources of jurisprudence: in Sunni theory the Qur'an, Sunnah, ijma and qiyas.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-ijma", en: "Ijma (consensus)", ar: "الإجماع", definition: md`Agreement of the qualified scholars of an era on a ruling; binding once established.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-qiyas", en: "Qiyas (analogy)", ar: "القياس", definition: md`Extending a ruling from a case in the texts to a new case that shares its effective cause ('illa).`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-madhhab", en: "Madhhab (school of law)", ar: "المذهب الفقهي", definition: md`A tradition of legal method and rulings: Hanafi, Maliki, Shafi'i, Hanbali (Sunni) and Ja'fari (Twelver Shia).`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-ijtihad", en: "Ijtihad", ar: "الاجتهاد", definition: md`A qualified scholar's independent reasoning to derive a ruling from the sources; contrasted with taqlid, following a school.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-fatwa", en: "Fatwa", ar: "الفتوى", definition: md`A mufti's expert opinion in answer to a question; not binding like a judge's decision.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-maqasid", en: "Maqasid al-sharia", ar: "مقاصد الشريعة", definition: md`The aims of the law; al-Ghazali's five essentials are religion, life, intellect, lineage and property.`, lesson: "pl24-l02", category: "institutional" },
  { id: "pl24-majalla", en: "Majalla", ar: "مجلة الأحكام العدلية", definition: md`The Ottoman codification of Hanafi civil law (1869 to 1876), the first Islamic civil code.`, lesson: "pl24-l02", category: "institutional" },
  // l03
  { id: "pl24-common-law", en: "Common law", ar: "القانون العام (النظام الأنجلوسكسوني)", definition: md`The legal family grown from English royal courts, in which judges' decisions and precedent are a main source of law.`, lesson: "pl24-l03", category: "institutional" },
  { id: "pl24-civil-law", en: "Civil law (legal family)", ar: "النظام اللاتيني (نظام القانون المدني)", definition: md`The legal family descended from Roman law and European codes, in which the written code is the main source.`, lesson: "pl24-l03", category: "institutional" },
  { id: "pl24-precedent", en: "Precedent (stare decisis)", ar: "السابقة القضائية", definition: md`Courts follow earlier decisions of higher courts on the same point of law.`, lesson: "pl24-l03", category: "institutional" },
  { id: "pl24-court-of-cassation", en: "Court of Cassation", ar: "محكمة التمييز", definition: md`Kuwait's highest ordinary court, which reviews how lower courts applied the law.`, lesson: "pl24-l03", category: "institutional" },
  { id: "pl24-fatwa-legislation-dept", en: "Fatwa and Legislation Department", ar: "إدارة الفتوى والتشريع", definition: md`The Kuwaiti government's legal adviser: drafts legislation, advises ministries and reviews government contracts.`, lesson: "pl24-l03", category: "institutional" },
  { id: "pl24-agreed-damages", en: "Agreed compensation clause", ar: "الشرط الجزائي", definition: md`A contract clause fixing damages in advance; under civil codes on the Egyptian model a court may generally reduce it if grossly excessive.`, lesson: "pl24-l03", category: "contractual" },
  // l04
  { id: "pl24-magna-carta", en: "Magna Carta", ar: "الماغنا كارتا (الميثاق الأعظم)", definition: md`The 1215 charter limiting King John's power; later a symbol of government under law and due process.`, lesson: "pl24-l04", category: "institutional" },
  { id: "pl24-rule-of-law", en: "Rule of law", ar: "سيادة القانون", definition: md`Everyone, including the government, is bound by public, prospective, clear laws applied equally by independent courts.`, lesson: "pl24-l04", category: "institutional" },
  { id: "pl24-veil-of-ignorance", en: "Veil of ignorance", ar: "حجاب الجهل", definition: md`Rawls's device: choose principles of justice without knowing your own place in society.`, lesson: "pl24-l04", category: "institutional" },
  { id: "pl24-difference-principle", en: "Difference principle", ar: "مبدأ الفرق", definition: md`Rawls: social and economic inequalities are just only if they benefit the least advantaged.`, lesson: "pl24-l04", category: "institutional" },
];

export default glossary;
