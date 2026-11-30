import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl06-game-theory", en: "Game theory", ar: "نظرية الألعاب", definition: md`The study of strategic situations, where each player's best choice depends on the choices of others. Founded by von Neumann and Morgenstern (1944).`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-payoff-matrix", en: "Payoff matrix", ar: "مصفوفة العوائد", definition: md`A table of strategies (rows for one player, columns for the other) with each cell giving (row payoff, column payoff).`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-dominant-strategy", en: "Dominant strategy", ar: "الاستراتيجية المهيمنة", definition: md`A strategy that is better for a player than any alternative whatever the others do.`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-prisoners-dilemma", en: "Prisoner's dilemma", ar: "معضلة السجين", definition: md`A game where defecting is dominant for each player but mutual defection is worse for both than mutual cooperation ($T > R > P > S$).`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-nash-equilibrium", en: "Nash equilibrium", ar: "توازن ناش", definition: md`A set of strategies where no player can gain by changing only their own strategy (Nash, 1950).`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-mixed-strategy", en: "Mixed strategy", ar: "الاستراتيجية المختلطة", definition: md`Choosing among strategies at random with set probabilities; every finite game has an equilibrium in mixed strategies.`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-zero-sum", en: "Zero-sum game", ar: "لعبة صفرية المجموع", definition: md`A game in which one player's gain is exactly the other's loss, so the total is fixed.`, lesson: "pl06-l01", category: "pm" },
  { id: "pl06-positive-sum", en: "Positive-sum game", ar: "لعبة موجبة المجموع", definition: md`A game in which the total payoff can grow, so all players can gain at once.`, lesson: "pl06-l01", category: "pm" },
  // l02
  { id: "pl06-repeated-game", en: "Repeated game", ar: "اللعبة المتكررة", definition: md`The same game played many times by the same players, so that future rounds can reward or punish present behaviour.`, lesson: "pl06-l02", category: "pm" },
  { id: "pl06-shadow-of-future", en: "Shadow of the future", ar: "ظل المستقبل", definition: md`Axelrod's phrase for the weight of future interactions; cooperation needs it to be long enough.`, lesson: "pl06-l02", category: "pm" },
  { id: "pl06-tit-for-tat", en: "Tit-for-tat", ar: "المعاملة بالمثل (واحدة بواحدة)", definition: md`Cooperate first, then copy the other's last move. Won Axelrod's tournaments (1980).`, lesson: "pl06-l02", category: "pm" },
  { id: "pl06-stag-hunt", en: "Stag hunt", ar: "صيد الأيل", definition: md`A coordination game from Rousseau (1755) with a good cooperative equilibrium and a safe, worse one; the obstacle is trust.`, lesson: "pl06-l02", category: "pm" },
  { id: "pl06-risk-dominance", en: "Risk dominance", ar: "الهيمنة من حيث المخاطرة", definition: md`Harsanyi and Selten's (1988) criterion for the safer of two equilibria: the one that is the better bet when you are unsure what the other will do.`, lesson: "pl06-l02", category: "pm" },
  // l03
  { id: "pl06-chicken", en: "Game of chicken (hawk-dove)", ar: "لعبة الجبان (لعبة الصقر والحمامة)", definition: md`A standoff where each side wants the other to back down and mutual defiance is the worst outcome.`, lesson: "pl06-l03", category: "pm" },
  { id: "pl06-credible-commitment", en: "Credible commitment", ar: "الالتزام الموثوق", definition: md`A visible, hard-to-reverse binding of your own options that makes a threat or promise believable (Schelling, 1960).`, lesson: "pl06-l03", category: "pm" },
  { id: "pl06-brinkmanship", en: "Brinkmanship", ar: "سياسة حافة الهاوية", definition: md`Deliberately creating a shared risk of disaster that neither side fully controls, to push the other side to concede.`, lesson: "pl06-l03", category: "pm" },
  { id: "pl06-focal-point", en: "Focal point (Schelling point)", ar: "النقطة المحورية (نقطة شيلينغ)", definition: md`A solution people choose without communicating because it stands out: a default, precedent, round number or equal split.`, lesson: "pl06-l03", category: "pm" },
  { id: "pl06-signalling", en: "Signalling", ar: "الإشارة (إرسال الإشارات)", definition: md`Revealing hidden information through an action whose cost differs between types (Spence, 1973).`, lesson: "pl06-l03", category: "pm" },
  { id: "pl06-costly-signal", en: "Costly signal (handicap principle)", ar: "الإشارة المكلفة (مبدأ الإعاقة)", definition: md`A signal that is believable because faking it would cost a low-quality sender more than it gains.`, lesson: "pl06-l03", category: "pm" },
  // l04
  { id: "pl06-batna", en: "BATNA", ar: "أفضل بديل لاتفاق تفاوضي", definition: md`Best Alternative To a Negotiated Agreement: what you will do if this negotiation fails (Fisher and Ury, 1981).`, lesson: "pl06-l04", category: "contractual" },
  { id: "pl06-reservation-price", en: "Reservation price", ar: "سعر التحفظ (الحد الأدنى المقبول)", definition: md`The worst deal a negotiator would still accept; set by the BATNA.`, lesson: "pl06-l04", category: "financial" },
  { id: "pl06-zopa", en: "ZOPA (zone of possible agreement)", ar: "منطقة الاتفاق الممكن", definition: md`The overlap between the two sides' reservation prices; any deal inside it beats both BATNAs.`, lesson: "pl06-l04", category: "contractual" },
  { id: "pl06-interests-positions", en: "Interests vs positions", ar: "المصالح لا المواقف", definition: md`A position is what a party demands; an interest is the reason behind it. Negotiating on interests creates value.`, lesson: "pl06-l04", category: "contractual" },
  { id: "pl06-nash-bargaining", en: "Nash bargaining solution", ar: "حل ناش للمساومة", definition: md`Nash's (1950) split of a negotiated surplus: with equal power, each side gets its BATNA plus half the surplus.`, lesson: "pl06-l04", category: "financial" },
  { id: "pl06-art-of-war", en: "The Art of War (Sun Tzu)", ar: "فن الحرب (صن تزو)", definition: md`A classical Chinese text on strategy attributed to Sun Tzu; source of lines such as "win without fighting" and "leave an outlet free".`, lesson: "pl06-l04", category: "pm" },
];

export default glossary;
