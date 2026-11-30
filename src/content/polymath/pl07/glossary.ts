import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl07-systems-thinking", en: "Systems thinking", ar: "التفكير المنظومي", definition: md`Explaining behaviour by the structure that produces it (stocks, flows, feedback loops, delays) rather than by individual events or people.`, lesson: "pl07-l01", category: "pm" },
  { id: "pl07-feedback-loop", en: "Feedback loop", ar: "حلقة التغذية الراجعة", definition: md`A closed chain of cause and effect in which the output of a process comes back to influence its own input.`, lesson: "pl07-l01", category: "technical" },
  { id: "pl07-reinforcing-loop", en: "Reinforcing (positive) feedback loop", ar: "حلقة التغذية الراجعة المعزِّزة (الموجبة)", definition: md`A loop in which a change produces more of the same change: accelerating growth or collapse; a vicious or virtuous circle.`, lesson: "pl07-l01", category: "technical" },
  { id: "pl07-balancing-loop", en: "Balancing (negative) feedback loop", ar: "حلقة التغذية الراجعة الموازِنة (السالبة)", definition: md`A loop that acts to close the gap between a state and a goal, producing goal-seeking behaviour and resistance to change.`, lesson: "pl07-l01", category: "technical" },
  { id: "pl07-stock-and-flow", en: "Stock and flow", ar: "المخزون والتدفق", definition: md`A stock is an accumulation at an instant (water, backlog, staff); flows are the rates that fill or drain it. Stocks change only through flows.`, lesson: "pl07-l01", category: "technical" },
  { id: "pl07-delay", en: "Delay (in a feedback loop)", ar: "التأخير الزمني في حلقة التغذية الراجعة", definition: md`A lag between an action and its visible effect; in a balancing loop it causes overshoot and oscillation.`, lesson: "pl07-l01", category: "technical" },
  { id: "pl07-le-chatelier", en: "Le Chatelier's principle", ar: "مبدأ لوشاتلييه", definition: md`Chemistry (1884): a system at equilibrium shifts to partly counteract an imposed change. Outside chemistry, only a metaphor for policy resistance.`, lesson: "pl07-l01", category: "technical" },
  { id: "pl07-policy-resistance", en: "Policy resistance", ar: "مقاومة السياسات", definition: md`The tendency of a system to absorb or undo an intervention because its actors' balancing loops pursue their own goals (Sterman).`, lesson: "pl07-l01", category: "pm" },
  // l02
  { id: "pl07-emergence", en: "Emergence", ar: "الانبثاق (الخصائص الناشئة)", definition: md`Behaviour of a whole that none of its parts has or intends, arising from local interactions (traffic jams, markets, flocks).`, lesson: "pl07-l02", category: "pm" },
  { id: "pl07-galls-law", en: "Gall's law", ar: "قانون غال", definition: md`A complex system that works evolved from a simple system that worked (John Gall, 1975).`, lesson: "pl07-l02", category: "pm" },
  { id: "pl07-chestertons-fence", en: "Chesterton's fence", ar: "سياج تشسترتون", definition: md`Do not remove a rule or structure until you know why it was put there (G. K. Chesterton, 1929).`, lesson: "pl07-l02", category: "pm" },
  { id: "pl07-unintended-consequences", en: "Unanticipated (unintended) consequences", ar: "العواقب غير المقصودة", definition: md`Effects of purposeful action that nobody intended; Merton (1936) traced them to ignorance, error, immediacy of interest, basic values and self-defeating predictions.`, lesson: "pl07-l02", category: "pm" },
  { id: "pl07-self-fulfilling-prophecy", en: "Self-fulfilling prophecy", ar: "النبوءة ذاتية التحقق", definition: md`A belief or prediction that causes the behaviour that makes it come true (term coined by Merton, 1948).`, lesson: "pl07-l02", category: "pm" },
  { id: "pl07-induced-demand", en: "Induced demand", ar: "الطلب المستحث", definition: md`Extra use created by extra capacity, for example new road lanes attracting more traffic (Duranton and Turner, 2011).`, lesson: "pl07-l02", category: "pm" },
  { id: "pl07-murphys-law", en: "Murphy's law", ar: "قانون مورفي", definition: md`Anything that can go wrong will go wrong; in practice, with enough exposures rare errors become likely, so design them out.`, lesson: "pl07-l02", category: "pm" },
  // l03
  { id: "pl07-network-effects", en: "Network effects", ar: "تأثيرات الشبكة", definition: md`Each user's value rises with the number of other users (direct) or of users on another side (indirect, two-sided).`, lesson: "pl07-l03", category: "financial" },
  { id: "pl07-metcalfes-law", en: "Metcalfe's law", ar: "قانون ميتكالف", definition: md`Network value proportional to $n^2$, from $n(n-1)/2$ possible links; contested, with $n \log n$ proposed as more realistic.`, lesson: "pl07-l03", category: "financial" },
  { id: "pl07-conways-law", en: "Conway's law", ar: "قانون كونواي", definition: md`Systems copy the communication structure of the organisations that design them (Melvin Conway, 1968).`, lesson: "pl07-l03", category: "pm" },
  { id: "pl07-brooks-law", en: "Brooks's law", ar: "قانون بروكس", definition: md`Adding people to a late software project makes it later (Fred Brooks, 1975).`, lesson: "pl07-l03", category: "pm" },
  // l04
  { id: "pl07-peter-principle", en: "Peter principle", ar: "مبدأ بيتر", definition: md`In a hierarchy every employee tends to rise to their level of incompetence (Peter and Hull, 1969).`, lesson: "pl07-l04", category: "pm" },
  { id: "pl07-bikeshedding", en: "Law of triviality (bikeshedding)", ar: "قانون التفاهة لباركنسون (الجدل حول موقف الدراجات)", definition: md`Groups spend time in inverse proportion to an item's importance (C. Northcote Parkinson, 1957).`, lesson: "pl07-l04", category: "pm" },
  { id: "pl07-requisite-variety", en: "Law of requisite variety", ar: "قانون التنوع المطلوب (قانون آشبي)", definition: md`Only variety can destroy variety: a regulator needs at least as many responses as the disturbances it handles (W. Ross Ashby, 1956).`, lesson: "pl07-l04", category: "pm" },
  { id: "pl07-leverage-points", en: "Leverage points", ar: "نقاط الارتكاز للتأثير في النظام", definition: md`Places to intervene in a system, ranked by Donella Meadows (1999) from parameters (weakest) to goals and paradigms (strongest).`, lesson: "pl07-l04", category: "pm" },
];

export default glossary;
