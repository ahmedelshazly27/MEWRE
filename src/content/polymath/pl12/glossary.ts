import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl12-forager", en: "Forager (hunter-gatherer)", ar: "الصياد الجامع (القاطف)", definition: md`A person who lives by hunting, fishing and gathering wild food, usually in small mobile bands; the way of life of all humans before farming.`, lesson: "pl12-l01", category: "technical" },
  { id: "pl12-neolithic-revolution", en: "Neolithic (farming) revolution", ar: "الثورة الزراعية (ثورة العصر الحجري الحديث)", definition: md`The shift from foraging to farming and herding, from about 9500 BCE in the Fertile Crescent and independently elsewhere.`, lesson: "pl12-l01", category: "technical" },
  { id: "pl12-domestication", en: "Domestication", ar: "التدجين (الاستئناس)", definition: md`The genetic change of a plant or animal under human selection so that it depends on people, for example wheat whose seeds no longer scatter.`, lesson: "pl12-l01", category: "technical" },
  { id: "pl12-fertile-crescent", en: "Fertile Crescent", ar: "الهلال الخصيب", definition: md`The arc from the Nile and the Levant through southeastern Turkey and down the Tigris and Euphrates, where farming began first.`, lesson: "pl12-l01", category: "technical" },
  { id: "pl12-holocene", en: "Holocene", ar: "عصر الهولوسين", definition: md`The warm, stable climate period that began about 11,700 years ago at the end of the last Ice Age.`, lesson: "pl12-l01", category: "technical" },
  // l02
  { id: "pl12-cuneiform", en: "Cuneiform", ar: "الكتابة المسمارية", definition: md`The wedge-shaped writing pressed into clay in Mesopotamia, which began as accounting at Uruk around 3300 to 3200 BCE.`, lesson: "pl12-l02", category: "technical" },
  { id: "pl12-city-state", en: "City-state", ar: "دولة المدينة", definition: md`An independent state made up of one city and its farmland, as in Sumer and classical Greece.`, lesson: "pl12-l02", category: "institutional" },
  { id: "pl12-mandate-of-heaven", en: "Mandate of Heaven", ar: "تفويض السماء", definition: md`The Chinese idea, from the Zhou conquest about 1046 BCE, that Heaven grants the right to rule to a virtuous dynasty and withdraws it from a corrupt one.`, lesson: "pl12-l02", category: "institutional" },
  { id: "pl12-dilmun", en: "Dilmun", ar: "دلمون", definition: md`A Bronze Age trading society of the Gulf centred on Bahrain, with a settlement on Failaka island around 2000 BCE.`, lesson: "pl12-l02", category: "institutional" },
  { id: "pl12-bronze-age-collapse", en: "Bronze Age collapse", ar: "انهيار العصر البرونزي", definition: md`The fall or weakening of many eastern Mediterranean and Near Eastern states around 1200 to 1150 BCE from several interacting shocks.`, lesson: "pl12-l02", category: "technical" },
  // l03
  { id: "pl12-axial-age", en: "Axial age", ar: "العصر المحوري", definition: md`Karl Jaspers's term (1949) for about 800 to 200 BCE, when thinkers across Eurasia turned to universal ethics; a contested label.`, lesson: "pl12-l03", category: "technical" },
  { id: "pl12-satrap", en: "Satrap", ar: "المرزبان (حاكم الولاية الفارسي)", definition: md`A governor of a province in the Persian empire, answering to the king.`, lesson: "pl12-l03", category: "institutional" },
  { id: "pl12-hellenistic", en: "Hellenistic", ar: "الهلنستي", definition: md`Relating to the Greek-speaking kingdoms founded by Alexander's successors after 323 BCE, from Egypt to Afghanistan.`, lesson: "pl12-l03", category: "technical" },
  { id: "pl12-pax-romana", en: "Pax Romana", ar: "السلام الروماني", definition: md`The roughly two centuries of relative peace and stability inside the Roman Empire from Augustus (27 BCE).`, lesson: "pl12-l03", category: "institutional" },
  // l04
  { id: "pl12-caliphate", en: "Caliphate", ar: "الخلافة", definition: md`The Islamic state led by a caliph (successor) after the Prophet Muhammad; the Umayyad (661 to 750) and Abbasid (from 750) caliphates were among the largest states of the medieval world.`, lesson: "pl12-l04", category: "institutional" },
  { id: "pl12-byzantium", en: "Byzantium (eastern Roman Empire)", ar: "الإمبراطورية البيزنطية (الروم)", definition: md`The Greek-speaking eastern Roman Empire ruled from Constantinople, 330 to 1453; its people called themselves Romans.`, lesson: "pl12-l04", category: "institutional" },
  { id: "pl12-pax-mongolica", en: "Pax Mongolica", ar: "السلام المغولي", definition: md`The period after the Mongol conquests when Mongol rule protected trade and travel across Eurasia.`, lesson: "pl12-l04", category: "institutional" },
  { id: "pl12-black-death", en: "Black Death", ar: "الموت الأسود (الطاعون الكبير)", definition: md`The plague pandemic of 1346 to 1353, caused by Yersinia pestis, which killed perhaps a third to a half of Europe's population.`, lesson: "pl12-l04", category: "technical" },
  { id: "pl12-serfdom", en: "Serfdom", ar: "القنانة", definition: md`A system in which peasants were legally bound to a lord's land and owed him labour or dues.`, lesson: "pl12-l04", category: "institutional" },
  // l05
  { id: "pl12-reformation", en: "Reformation", ar: "الإصلاح البروتستانتي", definition: md`The split in western Christianity begun by Martin Luther in 1517, creating Protestant churches.`, lesson: "pl12-l05", category: "institutional" },
  { id: "pl12-columbian-exchange", en: "Columbian exchange", ar: "التبادل الكولومبي", definition: md`Alfred Crosby's term (1972) for the transfer of crops, animals, people and diseases between the Americas and the rest of the world after 1492.`, lesson: "pl12-l05", category: "technical" },
  { id: "pl12-enlightenment", en: "Enlightenment", ar: "عصر التنوير", definition: md`The 18th-century movement that applied reason and evidence to government, religion and the economy.`, lesson: "pl12-l05", category: "technical" },
  { id: "pl12-industrial-revolution", en: "Industrial Revolution", ar: "الثورة الصناعية", definition: md`The shift, starting in Britain about 1760 to 1840, to machines powered by coal and steam, after which output per person kept rising.`, lesson: "pl12-l05", category: "technical" },
  { id: "pl12-malthusian-trap", en: "Malthusian trap", ar: "الفخ المالثوسي", definition: md`The pre-industrial pattern in which gains in output were absorbed by population growth, keeping income per person near subsistence.`, lesson: "pl12-l05", category: "financial" },
  { id: "pl12-great-divergence", en: "Great divergence", ar: "التباعد الكبير", definition: md`The pulling ahead of western Europe and its offshoots over the rest of the world between about 1500 and 1900, and the debate about its causes.`, lesson: "pl12-l05", category: "financial" },
];

export default glossary;
