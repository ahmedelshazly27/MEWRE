import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl20-medium-of-exchange", en: "Medium of exchange", ar: "وسيط التبادل", definition: md`Something generally accepted in payment for goods and services; one of the three functions of money.`, lesson: "pl20-l01", category: "financial" },
  { id: "pl20-unit-of-account", en: "Unit of account", ar: "وحدة الحساب", definition: md`The unit in which prices, debts and budgets are written; one of the three functions of money.`, lesson: "pl20-l01", category: "financial" },
  { id: "pl20-store-of-value", en: "Store of value", ar: "مخزن القيمة", definition: md`An asset that keeps purchasing power over time; one of the three functions of money.`, lesson: "pl20-l01", category: "financial" },
  { id: "pl20-double-coincidence", en: "Double coincidence of wants", ar: "التوافق المزدوج للرغبات", definition: md`The barter problem in Smith's story: each party must want exactly what the other has.`, lesson: "pl20-l01", category: "financial" },
  { id: "pl20-fractional-reserve", en: "Fractional reserve banking", ar: "نظام الاحتياطي الجزئي", definition: md`Banks hold only a fraction of deposits as reserves; most deposits are created when banks lend.`, lesson: "pl20-l01", category: "financial" },
  { id: "pl20-lender-of-last-resort", en: "Lender of last resort", ar: "المقرض الأخير", definition: md`A central bank's role of lending to sound banks in a panic; Bagehot (1873): freely, at a high rate, against good collateral.`, lesson: "pl20-l01", category: "institutional" },
  { id: "pl20-bank-run", en: "Bank run", ar: "التهافت على سحب الودائع", definition: md`Many depositors withdrawing at once out of fear that a bank cannot pay, which can break even a solvent bank.`, lesson: "pl20-l01", category: "financial" },
  // l02
  { id: "pl20-inflation", en: "Inflation", ar: "التضخم", definition: md`A sustained rise in the general price level, usually measured by a consumer price index.`, lesson: "pl20-l02", category: "financial" },
  { id: "pl20-cpi", en: "Consumer price index (CPI)", ar: "مؤشر أسعار المستهلك", definition: md`The cost of a fixed basket of household goods and services, tracked over time to measure inflation.`, lesson: "pl20-l02", category: "financial" },
  { id: "pl20-real-interest-rate", en: "Real interest rate", ar: "سعر الفائدة الحقيقي", definition: md`The nominal interest rate adjusted for inflation: $r \approx i - \pi$.`, lesson: "pl20-l02", category: "financial" },
  { id: "pl20-velocity", en: "Velocity of money", ar: "سرعة دوران النقود", definition: md`How many times a unit of money is spent per year; the $V$ in $MV = PY$.`, lesson: "pl20-l02", category: "financial" },
  { id: "pl20-hyperinflation", en: "Hyperinflation", ar: "التضخم المفرط", definition: md`Inflation of at least 50 % a month (Cagan, 1956), as in Germany in 1923 and Zimbabwe in 2008.`, lesson: "pl20-l02", category: "financial" },
  { id: "pl20-inflation-targeting", en: "Inflation targeting", ar: "استهداف التضخم", definition: md`A central bank's public commitment to a numerical inflation goal, often about 2 %; New Zealand was first, in 1990.`, lesson: "pl20-l02", category: "institutional" },
  // l03
  { id: "pl20-division-of-labour", en: "Division of labour", ar: "تقسيم العمل", definition: md`Splitting production into specialised tasks to raise productivity (Smith's pin factory).`, lesson: "pl20-l03", category: "technical" },
  { id: "pl20-invisible-hand", en: "Invisible hand", ar: "اليد الخفية", definition: md`Smith's metaphor for self-interest in competitive markets promoting the public good unintentionally.`, lesson: "pl20-l03", category: "technical" },
  { id: "pl20-aggregate-demand", en: "Aggregate demand", ar: "الطلب الكلي", definition: md`Total spending in an economy by households, firms, government and foreigners; central to Keynes.`, lesson: "pl20-l03", category: "financial" },
  { id: "pl20-multiplier", en: "Fiscal multiplier", ar: "المضاعف المالي", definition: md`The change in income per unit of extra government spending; $1/(1-c_d)$ in the simplest model.`, lesson: "pl20-l03", category: "financial" },
  { id: "pl20-creative-destruction", en: "Creative destruction", ar: "التدمير الخلّاق", definition: md`Schumpeter's term for innovation that destroys old firms, products and jobs while creating new ones.`, lesson: "pl20-l03", category: "technical" },
  // l04
  { id: "pl20-gold-standard", en: "Gold standard", ar: "قاعدة الذهب", definition: md`A monetary system in which currency is convertible into a fixed weight of gold.`, lesson: "pl20-l04", category: "institutional" },
  { id: "pl20-bretton-woods", en: "Bretton Woods system", ar: "نظام بريتون وودز", definition: md`The 1944 to 1971 order of currencies pegged to the dollar and the dollar to gold at USD 35 an ounce.`, lesson: "pl20-l04", category: "institutional" },
  { id: "pl20-petrodollar", en: "Petrodollar recycling", ar: "إعادة تدوير البترودولار", definition: md`The flow of oil exporters' dollar surpluses into Western banks and bonds, and on to borrowers abroad.`, lesson: "pl20-l04", category: "financial" },
  { id: "pl20-dutch-disease", en: "Dutch disease", ar: "المرض الهولندي", definition: md`A resource boom raises domestic costs relative to world prices and shrinks other traded industries.`, lesson: "pl20-l04", category: "financial" },
  { id: "pl20-resource-curse", en: "Resource curse", ar: "لعنة الموارد", definition: md`The contested tendency of resource-rich countries to grow more slowly and develop weaker institutions.`, lesson: "pl20-l04", category: "financial" },
  { id: "pl20-rentier-state", en: "Rentier state", ar: "الدولة الريعية", definition: md`A state funded mainly by external rents such as oil revenue rather than domestic taxation (Mahdavy 1970; Beblawi and Luciani 1987).`, lesson: "pl20-l04", category: "institutional" },
  { id: "pl20-sovereign-wealth-fund", en: "Sovereign wealth fund", ar: "صندوق الثروة السيادي", definition: md`A state-owned fund investing national savings, often resource revenue, abroad; Kuwait's dates from 1953.`, lesson: "pl20-l04", category: "institutional" },
];

export default glossary;
