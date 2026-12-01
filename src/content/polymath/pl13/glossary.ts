import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl13-july-crisis", en: "July crisis (1914)", ar: "أزمة يوليو (1914)", definition: md`The six weeks between the assassination of Archduke Franz Ferdinand (28 June 1914) and the outbreak of general war in Europe in early August.`, lesson: "pl13-l01", category: "institutional" },
  { id: "pl13-sykes-picot", en: "Sykes-Picot agreement", ar: "اتفاقية سايكس بيكو", definition: md`The secret British and French plan of May 1916 to divide the Ottoman Arab lands into zones of control and influence; published by the Bolsheviks in 1917. The lasting borders were set later.`, lesson: "pl13-l01", category: "institutional" },
  { id: "pl13-balfour-declaration", en: "Balfour Declaration", ar: "وعد بلفور", definition: md`British letter of 2 November 1917 supporting "a national home for the Jewish people" in Palestine, without prejudice to the rights of existing non-Jewish communities.`, lesson: "pl13-l01", category: "institutional" },
  { id: "pl13-mandate", en: "Mandate (League of Nations)", ar: "الانتداب", definition: md`A former enemy territory placed under a victor's administration after 1918, officially until it could stand alone: Syria and Lebanon (France); Iraq, Palestine and Transjordan (Britain).`, lesson: "pl13-l01", category: "institutional" },
  { id: "pl13-self-determination", en: "Self-determination", ar: "حق تقرير المصير", definition: md`The principle that a people should choose its own government; promoted by Woodrow Wilson in 1918 and applied selectively after the First World War.`, lesson: "pl13-l01", category: "institutional" },
  // l02
  { id: "pl13-bolsheviks", en: "Bolsheviks", ar: "البلاشفة", definition: md`Lenin's revolutionary Marxist party, which seized power in Russia in November 1917 and founded the Soviet Union in 1922.`, lesson: "pl13-l02", category: "institutional" },
  { id: "pl13-fascism", en: "Fascism", ar: "الفاشية", definition: md`A political movement of extreme nationalism, one-party rule, a leader cult and political violence; Mussolini's Italy from 1922, and in its Nazi form Hitler's Germany from 1933.`, lesson: "pl13-l02", category: "institutional" },
  { id: "pl13-great-depression", en: "Great Depression", ar: "الكساد الكبير", definition: md`The worldwide economic collapse of 1929 to the late 1930s; US unemployment reached about 25 % in 1933.`, lesson: "pl13-l02", category: "financial" },
  { id: "pl13-gold-standard", en: "Gold standard", ar: "قاعدة الذهب", definition: md`A system in which currencies are convertible into a fixed amount of gold; in the 1930s it spread deflation between countries.`, lesson: "pl13-l02", category: "financial" },
  { id: "pl13-deflation", en: "Deflation", ar: "الانكماش (انخفاض الأسعار)", definition: md`A general fall in prices; it raises the real burden of debts and can deepen a slump.`, lesson: "pl13-l02", category: "financial" },
  // l03
  { id: "pl13-appeasement", en: "Appeasement", ar: "سياسة الاسترضاء", definition: md`Conceding to an aggressor's demands to avoid war; British and French policy towards Hitler, peaking at Munich in September 1938.`, lesson: "pl13-l03", category: "institutional" },
  { id: "pl13-holocaust", en: "Holocaust (Shoah)", ar: "الهولوكوست (المحرقة)", definition: md`Nazi Germany's systematic murder of about six million Jews in 1941 to 1945, alongside Roma, disabled people and others.`, lesson: "pl13-l03", category: "institutional" },
  { id: "pl13-bretton-woods", en: "Bretton Woods system", ar: "نظام بريتون وودز", definition: md`The post-war monetary order agreed in 1944: currencies pegged to the US dollar, the dollar convertible into gold; it created the IMF and the World Bank.`, lesson: "pl13-l03", category: "financial" },
  { id: "pl13-united-nations", en: "United Nations", ar: "الأمم المتحدة", definition: md`The international organisation founded in 1945; its Security Council has five permanent members with a veto (US, Russia, China, Britain, France).`, lesson: "pl13-l03", category: "institutional" },
  // l04
  { id: "pl13-cold-war", en: "Cold War", ar: "الحرب الباردة", definition: md`The rivalry of about 1947 to 1991 between the US-led West and the Soviet-led East, fought through alliances, arms races and proxy wars, never directly.`, lesson: "pl13-l04", category: "institutional" },
  { id: "pl13-containment", en: "Containment", ar: "سياسة الاحتواء", definition: md`The US strategy of stopping the spread of Soviet influence without direct war (George Kennan, 1946 to 1947).`, lesson: "pl13-l04", category: "institutional" },
  { id: "pl13-mad", en: "Mutually assured destruction (MAD)", ar: "التدمير المتبادل المؤكد", definition: md`The condition in which each nuclear power can destroy the other even after being attacked first, so neither can rationally start a nuclear war.`, lesson: "pl13-l04", category: "institutional" },
  { id: "pl13-decolonisation", en: "Decolonisation", ar: "إنهاء الاستعمار", definition: md`The end of the European empires after 1945, which more than doubled the number of independent states within two decades.`, lesson: "pl13-l04", category: "institutional" },
  { id: "pl13-nakba", en: "Nakba", ar: "النكبة", definition: md`"Catastrophe": the Palestinian term for the flight and expulsion of about 700,000 Palestinians in the war of 1948, which Israelis call the War of Independence.`, lesson: "pl13-l04", category: "institutional" },
  { id: "pl13-opec", en: "OPEC", ar: "منظمة الدول المصدرة للنفط (أوبك)", definition: md`The Organization of the Petroleum Exporting Countries, founded in Baghdad in September 1960 by Iran, Iraq, Kuwait, Saudi Arabia and Venezuela.`, lesson: "pl13-l04", category: "institutional" },
  { id: "pl13-oil-embargo", en: "1973 oil embargo", ar: "حظر النفط عام 1973", definition: md`The Arab producers' supply cuts and embargo on the US and the Netherlands during the October War, which roughly quadrupled the oil price.`, lesson: "pl13-l04", category: "financial" },
  // l05
  { id: "pl13-glasnost-perestroika", en: "Glasnost and perestroika", ar: "الغلاسنوست والبيريسترويكا (الانفتاح وإعادة الهيكلة)", definition: md`Gorbachev's reforms from 1985: openness in public discussion and restructuring of the economy; they helped bring the Soviet system down.`, lesson: "pl13-l05", category: "institutional" },
  { id: "pl13-globalisation", en: "Globalisation", ar: "العولمة", definition: md`The growing integration of world markets for goods, capital, information and labour, accelerating after 1990.`, lesson: "pl13-l05", category: "financial" },
  { id: "pl13-quantitative-easing", en: "Quantitative easing", ar: "التيسير الكمي", definition: md`A central bank creating money to buy bonds and other assets on a large scale, used after 2008 and in 2020 when interest rates were already near zero.`, lesson: "pl13-l05", category: "financial" },
];

export default glossary;
