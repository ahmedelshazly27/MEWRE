import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl14-jahiliyya", en: "Jahiliyya", ar: "الجاهلية", definition: md`"The age of ignorance": the Muslim religious term for Arabia before Islam. Historians use "pre-Islamic Arabia" as the neutral term.`, lesson: "pl14-l01", category: "institutional" },
  { id: "pl14-dilmun", en: "Dilmun", ar: "دلمون", definition: md`Bronze Age trading civilisation centred on Bahrain (height about 2000 BCE), linking Mesopotamia and the Indus; Failaka in Kuwait held a Dilmun-era settlement.`, lesson: "pl14-l01", category: "institutional" },
  { id: "pl14-muruwwa", en: "Muruwwa", ar: "المروءة", definition: md`The pre-Islamic Arab code of virtue: courage, generosity, loyalty to kin and keeping one's word.`, lesson: "pl14-l01", category: "institutional" },
  { id: "pl14-muallaqat", en: "Mu'allaqat", ar: "المعلقات", definition: md`"The hanging odes": the most celebrated long poems of pre-Islamic Arabia; the story that they hung on the Ka'ba is usually treated as legend.`, lesson: "pl14-l01", category: "institutional" },
  // l02
  { id: "pl14-hijra", en: "Hijra", ar: "الهجرة", definition: md`The emigration of the Prophet and his followers from Mecca to Medina in 622; year 1 of the Islamic calendar.`, lesson: "pl14-l02", category: "institutional" },
  { id: "pl14-caliph", en: "Caliph (khalifa)", ar: "الخليفة", definition: md`"Successor": the title of the leaders of the Muslim community after the Prophet.`, lesson: "pl14-l02", category: "institutional" },
  { id: "pl14-rashidun", en: "Rashidun caliphs", ar: "الخلفاء الراشدون", definition: md`"The rightly guided": the Sunni term for the first four caliphs, Abu Bakr, Umar, Uthman and Ali (632 to 661).`, lesson: "pl14-l02", category: "institutional" },
  { id: "pl14-fitna", en: "Fitna", ar: "الفتنة", definition: md`Civil strife; the first fitna (656 to 661) followed the killing of Uthman and shaped the Sunni and Shia communities.`, lesson: "pl14-l02", category: "institutional" },
  { id: "pl14-amsar", en: "Amsar (garrison cities)", ar: "الأمصار", definition: md`New cities founded for the Arab armies after the conquests, such as Basra, Kufa and Fustat.`, lesson: "pl14-l02", category: "institutional" },
  { id: "pl14-mawali", en: "Mawali", ar: "الموالي", definition: md`Non-Arab converts attached to Arab tribes in the Umayyad period, whose grievances helped the Abbasid revolution.`, lesson: "pl14-l02", category: "institutional" },
  // l03
  { id: "pl14-bayt-al-hikma", en: "House of Wisdom (Bayt al-Hikma)", ar: "بيت الحكمة", definition: md`The Abbasid caliphs' library in Baghdad, linked with Harun al-Rashid and al-Ma'mun; popularly called an academy, but probably mainly a library within a wider movement.`, lesson: "pl14-l03", category: "institutional" },
  { id: "pl14-translation-movement", en: "Translation movement", ar: "حركة الترجمة", definition: md`The translation of Greek, Persian and Indian learning into Arabic, about 750 to 1000, funded by many patrons in Abbasid society.`, lesson: "pl14-l03", category: "institutional" },
  { id: "pl14-al-jabr", en: "Al-jabr (algebra)", ar: "الجبر", definition: md`"Restoring": the operation in al-Khwarizmi's book that gave algebra its name.`, lesson: "pl14-l03", category: "technical" },
  { id: "pl14-al-andalus", en: "Al-Andalus", ar: "الأندلس", definition: md`Muslim-ruled Iberia, 711 to 1492.`, lesson: "pl14-l03", category: "institutional" },
  { id: "pl14-taifa", en: "Taifa kingdoms", ar: "ملوك الطوائف", definition: md`The rival small Muslim kingdoms that followed the break-up of the caliphate of Cordoba in 1031.`, lesson: "pl14-l03", category: "institutional" },
  // l04
  { id: "pl14-tanzimat", en: "Tanzimat", ar: "التنظيمات", definition: md`"Reorganisation": Ottoman reforms of 1839 to 1876 on law, taxation, conscription and equality of subjects.`, lesson: "pl14-l04", category: "institutional" },
  { id: "pl14-nahda", en: "Nahda", ar: "النهضة", definition: md`The Arab cultural awakening of the nineteenth and early twentieth centuries, centred in Cairo and Beirut.`, lesson: "pl14-l04", category: "institutional" },
  { id: "pl14-asala-muasara", en: "Authenticity and modernity", ar: "الأصالة والمعاصرة", definition: md`The question of how to be modern while staying true to one's Arab and Islamic heritage, central to Nahda and later debates.`, lesson: "pl14-l04", category: "institutional" },
  { id: "pl14-defensive-modernisation", en: "Defensive modernisation", ar: "التحديث الدفاعي", definition: md`Reform from above that copies a stronger rival's army and administration in order to survive it.`, lesson: "pl14-l04", category: "institutional" },
  // l05
  { id: "pl14-utub", en: "Bani Utbah (al-Utub)", ar: "بنو عتبة (العتوب)", definition: md`The clans, including the Al Sabah and Al Khalifa, who settled at Kuwait in the early eighteenth century.`, lesson: "pl14-l05", category: "institutional" },
  { id: "pl14-ghaws", en: "Al-ghaws (pearl diving)", ar: "الغوص", definition: md`The summer pearl-diving season that, with sea trade, was the basis of Kuwait's economy before oil.`, lesson: "pl14-l05", category: "institutional" },
  { id: "pl14-nakhoda", en: "Nakhoda", ar: "النوخذة", definition: md`The captain of a dhow or pearling boat, who also advanced credit to the crew.`, lesson: "pl14-l05", category: "institutional" },
  { id: "pl14-protected-state", en: "Protected state (1899 agreement)", ar: "دولة محمية (اتفاقية 1899)", definition: md`Kuwait's status from 1899 to 1961: Britain controlled foreign relations, the ruler governed internally.`, lesson: "pl14-l05", category: "institutional" },
  { id: "pl14-rentier-state", en: "Rentier state", ar: "الدولة الريعية", definition: md`A state that lives mainly on external rents such as oil revenue rather than taxes, and distributes wealth through jobs and welfare.`, lesson: "pl14-l05", category: "financial" },
  { id: "pl14-national-assembly", en: "National Assembly (Majlis al-Umma)", ar: "مجلس الأمة", definition: md`Kuwait's parliament under the 1962 constitution: 50 elected members plus ministers, with legislative and oversight powers.`, lesson: "pl14-l05", category: "institutional" },
];

export default glossary;
