import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl15-inertia", en: "Inertia (Newton's first law)", ar: "القصور الذاتي (قانون نيوتن الأول)", definition: md`A body keeps moving in a straight line at steady speed, or stays at rest, unless a net force acts on it.`, lesson: "pl15-l01", category: "technical" },
  { id: "pl15-newton-second-law", en: "Newton's second law", ar: "قانون نيوتن الثاني", definition: md`Net force equals mass times acceleration, $F = ma$: force changes motion.`, lesson: "pl15-l01", category: "technical" },
  { id: "pl15-universal-gravitation", en: "Universal gravitation", ar: "الجذب العام (قانون الجاذبية الكونية)", definition: md`Every mass attracts every other with a force proportional to both masses and inversely proportional to the square of their distance (Newton, 1687).`, lesson: "pl15-l01", category: "technical" },
  { id: "pl15-determinism", en: "Determinism (clockwork universe)", ar: "الحتمية (الكون الآلي)", definition: md`The view that the present state and exact laws fix the whole future; Laplace's demon (1814) is its famous image.`, lesson: "pl15-l01", category: "technical" },
  { id: "pl15-chaos", en: "Chaos (butterfly effect)", ar: "الفوضى (أثر الفراشة)", definition: md`Sensitive dependence on initial conditions: in some deterministic systems tiny differences grow exponentially, so long-range prediction fails (Poincaré, Lorenz).`, lesson: "pl15-l01", category: "technical" },
  // l02
  { id: "pl15-first-law", en: "First law of thermodynamics", ar: "القانون الأول للديناميكا الحرارية", definition: md`Energy is never created or destroyed, only converted; heat is a form of energy.`, lesson: "pl15-l02", category: "technical" },
  { id: "pl15-second-law", en: "Second law of thermodynamics", ar: "القانون الثاني للديناميكا الحرارية", definition: md`Heat flows by itself only from hot to cold; the entropy of an isolated system never decreases (Clausius).`, lesson: "pl15-l02", category: "technical" },
  { id: "pl15-entropy", en: "Entropy", ar: "الإنتروبيا (القصور الحراري)", definition: md`A measure of how many microscopic arrangements match a system's observed state, or how spread out its energy is: $S = k\ln W$.`, lesson: "pl15-l02", category: "technical" },
  { id: "pl15-carnot-efficiency", en: "Carnot efficiency", ar: "كفاءة كارنو", definition: md`The maximum efficiency of any heat engine between two temperatures in kelvin: $1 - T_c/T_h$.`, lesson: "pl15-l02", category: "technical" },
  { id: "pl15-cop", en: "Coefficient of performance (COP)", ar: "معامل الأداء", definition: md`For a cooling machine, heat removed per unit of electrical work; the ideal value is $T_c/(T_h - T_c)$.`, lesson: "pl15-l02", category: "technical" },
  { id: "pl15-arrow-of-time", en: "Arrow of time", ar: "سهم الزمن", definition: md`The one-way direction of time in experience, explained by entropy rising from a low-entropy past (Eddington, 1927).`, lesson: "pl15-l02", category: "technical" },
  // l03
  { id: "pl15-em-field", en: "Electromagnetic field", ar: "المجال الكهرومغناطيسي", definition: md`Electric and magnetic fields filling space; their travelling ripples are light, radio and all electromagnetic waves (Maxwell, 1865).`, lesson: "pl15-l03", category: "technical" },
  { id: "pl15-special-relativity", en: "Special relativity", ar: "النسبية الخاصة", definition: md`Einstein's 1905 theory: the laws of physics and the speed of light are the same for all steadily moving observers.`, lesson: "pl15-l03", category: "technical" },
  { id: "pl15-time-dilation", en: "Time dilation", ar: "تمدد الزمن", definition: md`Moving clocks, and clocks deeper in gravity, run slower relative to others; measured in muons, flown atomic clocks and GPS.`, lesson: "pl15-l03", category: "technical" },
  { id: "pl15-lorentz-factor", en: "Lorentz factor", ar: "معامل لورنتز", definition: md`$\gamma = 1/\sqrt{1 - v^2/c^2}$, the factor by which a moving clock runs slow.`, lesson: "pl15-l03", category: "technical" },
  { id: "pl15-mass-energy", en: "Mass-energy equivalence", ar: "تكافؤ الكتلة والطاقة", definition: md`$E = mc^2$: mass is a form of energy; one gram corresponds to about 25 GWh.`, lesson: "pl15-l03", category: "technical" },
  { id: "pl15-general-relativity", en: "General relativity", ar: "النسبية العامة", definition: md`Einstein's 1915 theory of gravity as the curvature of space and time by mass and energy.`, lesson: "pl15-l03", category: "technical" },
  // l04
  { id: "pl15-photon", en: "Photon", ar: "الفوتون", definition: md`A packet (quantum) of light with energy $E = hf$.`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-band-gap", en: "Band gap", ar: "فجوة النطاق (فجوة الطاقة)", definition: md`The minimum energy needed to free an electron in a semiconductor to carry current; 1.12 eV for silicon.`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-uncertainty-principle", en: "Uncertainty principle", ar: "مبدأ عدم اليقين (مبدأ الريبة)", definition: md`Position and momentum cannot both be sharply defined: $\Delta x\,\Delta p \geq \hbar/2$ (Heisenberg, 1927).`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-redshift", en: "Redshift", ar: "الانزياح نحو الأحمر", definition: md`The stretching of light to longer wavelengths from receding sources; for distant galaxies, a sign of cosmic expansion.`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-hubble-constant", en: "Hubble constant", ar: "ثابت هابل", definition: md`The present expansion rate of the universe, $H_0$, about 67 to 73 km/s per megaparsec depending on the method.`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-cmb", en: "Cosmic microwave background", ar: "إشعاع الخلفية الكونية الميكروي", definition: md`The cooled glow (now 2.7 K) of the hot early universe, released about 380,000 years after the Big Bang; found in 1965.`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-dark-matter", en: "Dark matter", ar: "المادة المظلمة", definition: md`Unseen matter, about 27 % of the universe's energy content, inferred from its gravity; its nature is unknown.`, lesson: "pl15-l04", category: "technical" },
  { id: "pl15-dark-energy", en: "Dark energy", ar: "الطاقة المظلمة", definition: md`Whatever drives the accelerating expansion of the universe, about 68 % of its energy content; discovered in 1998.`, lesson: "pl15-l04", category: "technical" },
];

export default glossary;
