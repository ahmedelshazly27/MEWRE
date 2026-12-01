import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl19-machiavellian", en: "Machiavellian realism", ar: "الواقعية الميكافيلية", definition: md`Machiavelli's method of describing how power is actually won and kept rather than how rulers ought to behave (The Prince, 1513).`, lesson: "pl19-l01", category: "institutional" },
  { id: "pl19-virtu-fortuna", en: "Virtù and fortuna", ar: "البراعة والحظ", definition: md`Machiavelli's pair: fortuna is chance and circumstance; virtù is the skill and preparation with which a leader meets it.`, lesson: "pl19-l01", category: "institutional" },
  { id: "pl19-state", en: "State (Weber)", ar: "الدولة (عند فيبر)", definition: md`A human community that successfully claims the monopoly of the legitimate use of physical force within a given territory (1919).`, lesson: "pl19-l01", category: "institutional" },
  { id: "pl19-legitimacy", en: "Legitimacy", ar: "الشرعية", definition: md`The acceptance of a ruler's or institution's power as rightful, which turns power into authority and makes obedience largely voluntary.`, lesson: "pl19-l01", category: "institutional" },
  { id: "pl19-traditional-authority", en: "Traditional authority", ar: "السلطة التقليدية", definition: md`Weber: obedience based on custom and inherited status.`, lesson: "pl19-l01", category: "institutional" },
  { id: "pl19-charismatic-authority", en: "Charismatic authority", ar: "السلطة الكاريزمية", definition: md`Weber: obedience based on devotion to an exceptional person; unstable at succession unless routinised.`, lesson: "pl19-l01", category: "institutional" },
  { id: "pl19-rational-legal-authority", en: "Rational-legal authority", ar: "السلطة العقلانية القانونية", definition: md`Weber: obedience to rules and offices rather than to persons; the basis of modern bureaucracy.`, lesson: "pl19-l01", category: "institutional" },
  // l02
  { id: "pl19-social-contract", en: "Social contract", ar: "العقد الاجتماعي", definition: md`The idea that political authority is justified by an agreement, real or hypothetical, among people who would otherwise live without government.`, lesson: "pl19-l02", category: "institutional" },
  { id: "pl19-state-of-nature", en: "State of nature", ar: "حالة الطبيعة", definition: md`The imagined condition of people without any government, used as the starting point of social contract theories.`, lesson: "pl19-l02", category: "institutional" },
  { id: "pl19-natural-rights", en: "Natural rights", ar: "الحقوق الطبيعية", definition: md`Rights people hold before and independently of government; for Locke, life, liberty and property.`, lesson: "pl19-l02", category: "institutional" },
  { id: "pl19-consent", en: "Consent of the governed", ar: "رضا المحكومين", definition: md`The principle that government's just powers come from the agreement of the people it governs (Locke; US Declaration of Independence, 1776).`, lesson: "pl19-l02", category: "institutional" },
  { id: "pl19-general-will", en: "General will", ar: "الإرادة العامة", definition: md`Rousseau (1762): what citizens as a body judge best for the common good, as opposed to the sum of private interests.`, lesson: "pl19-l02", category: "institutional" },
  { id: "pl19-rentier-state", en: "Rentier state", ar: "الدولة الريعية", definition: md`A state financed mainly by external resource rents (such as oil) rather than by taxing citizens; a debated theory about how this shapes politics.`, lesson: "pl19-l02", category: "institutional" },
  // l03
  { id: "pl19-separation-of-powers", en: "Separation of powers", ar: "الفصل بين السلطات", definition: md`Montesquieu (1748): legislative, executive and judicial power held by different hands so that power checks power.`, lesson: "pl19-l03", category: "institutional" },
  { id: "pl19-checks-balances", en: "Checks and balances", ar: "الضوابط والتوازنات", definition: md`Tools by which each branch restrains the others (veto, budget, questioning, judicial review).`, lesson: "pl19-l03", category: "institutional" },
  { id: "pl19-parliamentary-system", en: "Parliamentary system", ar: "النظام البرلماني", definition: md`A system in which the government comes from and can be removed by the parliament through a vote of no confidence.`, lesson: "pl19-l03", category: "institutional" },
  { id: "pl19-presidential-system", en: "Presidential system", ar: "النظام الرئاسي", definition: md`A system with a separately elected head of government serving a fixed term, removable only by impeachment.`, lesson: "pl19-l03", category: "institutional" },
  { id: "pl19-liberal-democracy", en: "Liberal democracy", ar: "الديمقراطية الليبرالية", definition: md`Democracy with competitive elections plus the rule of law, protected rights and independent courts.`, lesson: "pl19-l03", category: "institutional" },
  { id: "pl19-tyranny-majority", en: "Tyranny of the majority", ar: "طغيان الأغلبية", definition: md`A majority using its power to violate the rights of minorities or dissenters (Tocqueville, 1835; Mill, 1859).`, lesson: "pl19-l03", category: "institutional" },
  { id: "pl19-istijwab", en: "Interpellation (istijwab)", ar: "الاستجواب", definition: md`A formal parliamentary questioning of a minister, which in Kuwait's constitution can lead to a vote of no confidence in that minister.`, lesson: "pl19-l03", category: "institutional" },
  // l04
  { id: "pl19-realism", en: "Realism (international relations)", ar: "الواقعية (في العلاقات الدولية)", definition: md`The view that, with no world government, states seek security and power, and the balance of power drives behaviour.`, lesson: "pl19-l04", category: "institutional" },
  { id: "pl19-liberalism", en: "Liberalism (international relations)", ar: "الليبرالية (في العلاقات الدولية)", definition: md`The view that trade, institutions, law and democracy can make cooperation between states durable.`, lesson: "pl19-l04", category: "institutional" },
  { id: "pl19-security-dilemma", en: "Security dilemma", ar: "معضلة الأمن", definition: md`One state's defensive measures make others less secure, so they respond and all end up less safe.`, lesson: "pl19-l04", category: "institutional" },
  { id: "pl19-thucydides-trap", en: "Thucydides trap", ar: "فخ ثوسيديدس", definition: md`Allison's term (2017) for the risk of war when a rising power threatens to displace a ruling power; contested.`, lesson: "pl19-l04", category: "institutional" },
  { id: "pl19-soft-power", en: "Soft power", ar: "القوة الناعمة", definition: md`Nye (1990): getting others to want what you want through attraction rather than coercion or payment.`, lesson: "pl19-l04", category: "institutional" },
];

export default glossary;
