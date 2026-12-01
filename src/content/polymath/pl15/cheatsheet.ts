import { md } from "../../schema";

const cheatSheet = md`# PL15 Physics and the universe: cheat sheet

## Newton and the clockwork universe (lesson 1)

- **First law (inertia):** motion continues by itself; force changes motion.
- **Second law:** $F = ma$; 1 N accelerates 1 kg by 1 m/s².
- **Third law:** forces come in equal and opposite pairs (rockets, recoil).
- **Universal gravitation:** $F = Gm_1m_2/r^2$; double the distance, a quarter of the force.
- **Why all things fall together:** the pull and the inertia both scale with mass, so mass cancels.
- **The Moon test:** at 60 Earth radii the Moon falls at $9.81/3600 \approx 0.0027$ m/s², exactly as observed. An orbit is a fall that keeps missing.
- **Space station:** about 7.7 km/s, 93-minute laps; gravity there is 88 % of the surface value. Weightless means free fall.
- **Laplace's demon (1814):** perfect knowledge plus exact laws would give the whole future.
- **Chaos (Poincaré 1890, Lorenz 1963):** tiny starting errors grow exponentially; weather beyond about ten days is unpredictable even with exact laws.
- **Where Newton fails:** near light speed, in strong gravity, for precise timing (GPS), inside atoms.

## Energy, heat and entropy (lesson 2)

- **First law:** energy is conserved (Mayer, Joule, Helmholtz, 1840s).
- **Second law:** heat flows by itself only from hot to cold; entropy of an isolated system never falls (Clausius 1850; entropy named 1865).
- **Carnot limit (1824):** $\eta_{max} = 1 - T_c/T_h$, in kelvin. Summer heat raises $T_c$ and lowers the limit.
- **Boltzmann (1877):** $S = k\ln W$; spread-out states have overwhelmingly more arrangements.
- **Coins:** 100 coins: 1 way for all heads, about $10^{29}$ for 50 heads.
- **Arrow of time (Eddington, 1927):** the past is the low-entropy direction; it needs a low-entropy start (the Big Bang).
- **Not violations:** fridges, air conditioners, living things (they export entropy).
- **Use it:** any efficiency claim above the Carnot limit is wrong.

| Case | Numbers | Result |
|---|---|---|
| Steam plant, 565 °C, condenser 45 °C | $1 - 318/838$ | 62 % limit; real about 37 % |
| Same plant, condenser 25 °C | $1 - 298/838$ | 64.4 % limit |
| AC, 24 °C in, 48 °C out | $297/24$ | ideal COP 12.4; real about 3 |
| AC removing 3 kW at COP 3 | $3 + 1$ | 4 kW dumped outdoors |
| Waste heat 180 °C, ambient 45 °C | $1 - 318/453$ | 30 % limit |

## Fields, light and relativity (lesson 3)

- **Faraday (1831):** a changing magnetic field makes a current (induction: every generator and transformer).
- **Maxwell (1865):** light is an electromagnetic wave; $c = 1/\sqrt{\mu_0\varepsilon_0} \approx 300{,}000$ km/s.
- **Michelson and Morley (1887):** no ether; the speed of light does not change with Earth's motion.
- **Special relativity (1905):** physics and $c$ are the same for all steady observers; moving clocks run slow by $\gamma$.
- **Muons:** at 99.5 % of $c$, $\gamma \approx 10$; they reach the ground.
- **E = mc²:** 1 g $= 9\times10^{13}$ J $\approx 25$ GWh, a day of a 1,000 MW plant. Fission releases about 0.1 % of the mass.
- **General relativity (1915):** gravity is curved spacetime; light bends (1919 eclipse), Mercury precesses, clocks lower down run slower.
- **Einstein and the bomb:** signed the 1939 warning letter; did not work on the Manhattan Project.

| GPS clock effect | Cause | Per day |
|---|---|---|
| Special relativity | speed 3.9 km/s | 7 μs slow |
| General relativity | 20,200 km higher in gravity | 45 μs fast |
| Net | | 38 μs fast, about 11 km of light travel |
| Fix | clock set to 10.22999999543 MHz | ticks right in orbit |

## The quantum world and the cosmos (lesson 4)

- **Photons:** $E = hf$; $E\,[\text{eV}] \approx 1240/\lambda\,[\text{nm}]$. One photon frees at most one electron.
- **Silicon:** band gap 1.12 eV, so light beyond about 1,107 nm is useless; single-junction limit about 33 % (silicon in practice about 29 %).
- **Uncertainty (Heisenberg, 1927):** $\Delta x\,\Delta p \geq \hbar/2$; a property of the state, not of instruments; why atoms have a size.
- **Probability (Born, 1926):** quantum theory gives exact probabilities, not single outcomes.
- **Expansion:** $v = H_0d$ (Lemaître 1927, Hubble 1929); $1/H_0 \approx 14$ billion years for $H_0 = 70$.
- **Big Bang evidence:** redshifts, the cosmic microwave background (1965, now 2.7 K), light-element abundances. Age 13.8 billion years.
- **Not an explosion in space:** space itself expands everywhere.
- **Contents (Planck 2018):** ordinary matter 4.9 %, dark matter 26.6 %, dark energy 68.5 %.
- **Dark matter:** Zwicky 1933 (Coma cluster), Rubin 1970s (galaxy rotation); nature unknown.
- **Dark energy:** accelerating expansion found 1998 (Nobel 2011); nature unknown.
- **Hubble tension:** about 67 (early universe) against about 73 (nearby) km/s per Mpc.

| Object | Light-travel time |
|---|---|
| Moon | 1.3 s |
| Sun | 8.3 min |
| Proxima Centauri | 4.2 years |
| Canopus (Suhail) | about 310 years |
| Andromeda galaxy | 2.5 million years |
| Observable universe (radius 46 billion light-years) | 13.8 billion years |

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Newton's second law | $F = ma$ | Lesson 1 |
| Gravitation | $F = Gm_1m_2/r^2$ | Lesson 1 |
| Circular orbit speed | $v = \sqrt{GM/r}$ | Lesson 1 |
| Carnot limit | $\eta_{max} = 1 - T_c/T_h$ | Lesson 2 |
| Ideal cooling COP | $T_c/(T_h - T_c)$ | Lesson 2 |
| Boltzmann entropy | $S = k\ln W$ | Lesson 2 |
| Lorentz factor | $\gamma = 1/\sqrt{1 - v^2/c^2}$ | Lesson 3 |
| Mass-energy | $E = mc^2$ | Lesson 3 |
| Photon energy | $E = hf = hc/\lambda$ | Lesson 4 |
| Uncertainty | $\Delta x\,\Delta p \geq \hbar/2$ | Lesson 4 |
| Hubble-Lemaître law | $v = H_0d$ | Lesson 4 |

## Say it well

- **Newton:** "The Moon is falling like an apple; it just keeps missing."
- **Entropy:** "Energy is never lost, it spreads out, and spread-out energy is less useful."
- **Relativity:** "GPS corrects for Einstein every day, or your phone would drift by kilometres."
- **Quantum:** "A solar cell counts photons, not brightness."
- **Cosmos:** "Everything we can see is about 5 % of the universe."
`;

export default cheatSheet;
