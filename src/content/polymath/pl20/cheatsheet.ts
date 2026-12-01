import { md } from "../../schema";

const cheatSheet = md`# PL20 Money, markets and economic history: cheat sheet

## Conventions

- **Evidence labels:** solid (well established), mixed (real but narrower than the popular version), contested (scholars disagree), myth (popular but wrong).
- **Numbers:** worked examples marked illustrative are not real data; historical figures are as usually reported, so check the source before quoting exact values.

## What money is

- **Three functions:** medium of exchange, unit of account, store of value.
- **Barter story:** Adam Smith, Wealth of Nations, 1776. **Myth as history:** no pre-money barter economy found (Humphrey 1985; Graeber 2011).
- **Credit first:** Mesopotamian temples kept debts in silver and barley units from about 3000 BCE; coins in Lydia about 600 BCE.
- **Barter after money:** POW camps (Radford 1945: cigarettes became money), collapsing economies.
- **Money as ledger:** Yap stones changed owner without moving.
- **Loans create deposits:** Bank of England, 2014. Banks do not lend out savers' deposits.
- **Limits on lending:** capital, creditworthy borrowers, the policy interest rate.
- **Bank run:** fear of not being paid can break a sound bank (Northern Rock 2007, SVB 2023).
- **Bagehot (1873):** lend freely, at a high rate, against good collateral.
- **Kuwait:** dinar 1961; Central Bank of Kuwait from 1969; basket peg since 2007 (other GCC currencies pegged to USD).

## Inflation and hyperinflation

| Idea | Statement | Strength |
|---|---|---|
| **Inflation** | Sustained rise in the general price level (CPI) | Solid |
| **Rule of 70** | Halving time about 70/g years | Arithmetic |
| **Fisher** | Real rate about nominal minus inflation | Solid |
| **Quantity equation** | MV = PY; tight at high inflation, loose at low | Mixed |
| **Hyperinflation** | At least 50 % a month (Cagan 1956) | Definition |
| **Inflation targeting** | About 2 %; New Zealand first, 1990 | Solid |

- **Weimar chain:** war debt, reparations (1921: 132 bn gold marks), deficits financed by the Reichsbank, Ruhr occupation 1923 and passive resistance paid with new money, collapse of trust.
- **Weimar peak:** November 1923, about 4.2 trillion marks per USD (4.2 in 1914).
- **Weimar cure:** Rentenmark (1 per trillion paper marks) plus fiscal reform; Dawes Plan 1924.
- **Debate:** reparations versus domestic choices as causes.
- **Zimbabwe chain:** land seizures from 2000, output collapse, central bank financing, peak about 79.6 bn % a month (Nov 2008, estimate).
- **Zimbabwe cure:** 2009, US dollar and rand replace the Zimbabwe dollar.

## Four economists

| Economist | Big idea | Key work | Say it well |
|---|---|---|---|
| **Adam Smith** (1723 to 1790) | Division of labour; invisible hand | Wealth of Nations, 1776 | "The invisible hand needs competition; Smith warned about price-fixing." |
| **J. M. Keynes** (1883 to 1946) | Demand can be too low; multiplier; paradox of thrift | General Theory, 1936 | "One person's spending is another's income." |
| **F. A. Hayek** (1899 to 1992) | Prices carry dispersed knowledge | Use of Knowledge in Society, 1945 | "A price is a message." |
| **J. Schumpeter** (1883 to 1950) | Creative destruction | Capitalism, Socialism and Democracy, 1942 | "Growth means old industries die." |

- **Pin factory:** 10 workers, about 48,000 pins a day (4,800 each) against at most 20 alone.
- **Smith's warning:** people of the same trade meet and conspire to raise prices.
- **Multiplier:** closed, MPC 0.8 gives 5; half spending on imports gives about 1.7.
- **Real multipliers:** often about 0.5 to 2.
- **Hayek in your sector:** subsidised flat electricity tariffs send no peak signal.
- **Schumpeter in the Gulf:** cultured pearls ended the pearl trade (1930s); solar now pressures oil-fired power.

## Gold, dollars and oil

- **Gold standard:** about 1870s to 1914; abandoned in the 1930s.
- **Bretton Woods (July 1944):** currencies pegged to USD; USD 35 per ounce of gold; IMF and World Bank.
- **Triffin dilemma (1960):** world needs dollars, which needs US deficits, which undermine convertibility.
- **Nixon shock:** 15 August 1971; floating by 1973.
- **Oil shock 1973:** about USD 3 to nearly 12 a barrel (posted price, Arabian light).
- **Recycling:** surpluses to Western banks, loans to Latin America, Mexico default August 1982.
- **Petrodollar myth:** no published "dollars only" treaty; dollar pricing is largely market convention.
- **Dutch disease:** spending effect plus resource-movement effect raise the real exchange rate; under a peg, via domestic prices and wages.
- **Resource curse:** Auty 1993; Sachs and Warner 1995; contested; institutions decide.
- **Rentier state:** Mahdavy 1970; Beblawi and Luciani 1987; a lens, not a verdict.
- **Norway:** fund 1990; spend about 3 % a year since 2017.
- **Kuwait:** Burgan oil 1938; Kuwait Investment Board 1953; Fund for Future Generations 1976; KIA 1982.

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Money multiplier | $m = 1/r$ | Lesson 1 |
| Halving time | $t_{1/2} = \ln 2/\ln(1+g) \approx 70/g$ | Lesson 2 |
| Real interest rate | $1+r = (1+i)/(1+\pi)$ | Lesson 2 |
| Quantity equation | $MV = PY$ | Lesson 2 |
| Keynesian multiplier | $k = 1/(1-c_d)$ | Lesson 3 |
| Real appreciation | domestic price index / world price index | Lesson 4 |
`;

export default cheatSheet;
