import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl15-newton-second",
    name: "Newton's second law",
    tex: String.raw`F = ma`,
    vars: [
      { sym: "F", meaning: "Net force on the body", unit: "N" },
      { sym: "m", meaning: "Mass of the body", unit: "kg" },
      { sym: "a", meaning: "Acceleration (change of velocity per second)", unit: "m/s²" },
    ],
    explanation: md`Force changes motion; it does not sustain it. One newton accelerates one kilogram by 1 m/s². Valid at everyday speeds; near light speed special relativity takes over.`,
    lesson: "pl15-l01",
  },
  {
    id: "pl15-gravitation",
    name: "Newton's law of universal gravitation",
    tex: String.raw`F = \frac{G\,m_1 m_2}{r^2}`,
    vars: [
      { sym: "F", meaning: "Attractive force between the two masses", unit: "N" },
      { sym: "G", meaning: "Gravitational constant, 6.674 × 10⁻¹¹", unit: "N·m²/kg²" },
      { sym: "m_1, m_2", meaning: "The two masses", unit: "kg" },
      { sym: "r", meaning: "Distance between their centres", unit: "m" },
    ],
    explanation: md`Inverse-square law: double the distance, a quarter of the force. Near the Earth's surface it gives $g = GM/R^2 \approx 9.81$ m/s²; at 60 Earth radii (the Moon) about 0.0027 m/s². For circular orbits it gives $v = \sqrt{GM/r}$.`,
    lesson: "pl15-l01",
  },
  {
    id: "pl15-carnot",
    name: "Carnot efficiency limit",
    tex: String.raw`\eta_{max} = 1 - \frac{T_c}{T_h}`,
    vars: [
      { sym: "\\eta_{max}", meaning: "Highest possible fraction of heat turned into work", unit: "dimensionless" },
      { sym: "T_c", meaning: "Temperature of the cold sink", unit: "K" },
      { sym: "T_h", meaning: "Temperature of the hot source", unit: "K" },
    ],
    explanation: md`No heat engine can beat it (Carnot, 1824). Always use kelvin (°C + 273.15). Steam at 565 °C with a 45 °C condenser: 62 %. Real plants reach roughly half to three quarters of the limit (steam about 60 %, combined cycle about 75 %).`,
    lesson: "pl15-l02",
  },
  {
    id: "pl15-boltzmann",
    name: "Boltzmann's entropy",
    tex: String.raw`S = k_B \ln W`,
    vars: [
      { sym: "S", meaning: "Entropy", unit: "J/K" },
      { sym: "k_B", meaning: "Boltzmann constant, 1.381 × 10⁻²³", unit: "J/K" },
      { sym: "W", meaning: "Number of microscopic arrangements consistent with the observed state", unit: "dimensionless" },
    ],
    explanation: md`Entropy counts arrangements. States with vastly more arrangements are where random motion leads, which is why the second law holds so reliably for large systems.`,
    lesson: "pl15-l02",
  },
  {
    id: "pl15-cop-cooling",
    name: "Ideal (Carnot) coefficient of performance for cooling",
    tex: String.raw`\text{COP}_{max} = \frac{T_c}{T_h - T_c}`,
    vars: [
      { sym: "\\text{COP}_{max}", meaning: "Heat removed per unit of work, at best", unit: "dimensionless" },
      { sym: "T_c", meaning: "Temperature of the cooled space", unit: "K" },
      { sym: "T_h", meaning: "Temperature of the outdoors where heat is dumped", unit: "K" },
    ],
    explanation: md`For 24 °C inside and 48 °C outside the ideal COP is about 12.4; real air conditioners reach about 2.5 to 3.5 in such heat. Heat dumped outside = heat removed + electricity used.`,
    lesson: "pl15-l02",
  },
  {
    id: "pl15-lorentz-factor",
    name: "Lorentz factor (time dilation)",
    tex: String.raw`\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`,
    vars: [
      { sym: "\\gamma", meaning: "Factor by which a moving clock runs slow", unit: "dimensionless" },
      { sym: "v", meaning: "Relative speed", unit: "m/s" },
      { sym: "c", meaning: "Speed of light, 2.998 × 10⁸", unit: "m/s" },
    ],
    explanation: md`At 80 % of light speed $\gamma = 1.667$; at 99.5 % about 10. For small speeds the fractional slowing is about $v^2/2c^2$ (7 μs per day for GPS satellites).`,
    lesson: "pl15-l03",
  },
  {
    id: "pl15-mass-energy",
    name: "Mass-energy equivalence",
    tex: String.raw`E = mc^2`,
    vars: [
      { sym: "E", meaning: "Rest energy", unit: "J" },
      { sym: "m", meaning: "Mass", unit: "kg" },
      { sym: "c", meaning: "Speed of light", unit: "m/s" },
    ],
    explanation: md`One gram is $9\times10^{13}$ J, about 25 GWh. Fission releases about 0.1 % of the fuel's mass as energy; chemical burning less than a billionth.`,
    lesson: "pl15-l03",
  },
  {
    id: "pl15-photon-energy",
    name: "Photon energy",
    tex: String.raw`E = hf = \frac{hc}{\lambda}`,
    vars: [
      { sym: "E", meaning: "Energy of one photon", unit: "J (or eV)" },
      { sym: "h", meaning: "Planck constant, 6.626 × 10⁻³⁴", unit: "J·s" },
      { sym: "f", meaning: "Frequency", unit: "Hz" },
      { sym: "\\lambda", meaning: "Wavelength", unit: "m" },
    ],
    explanation: md`Handy form: $E\,[\text{eV}] \approx 1240/\lambda\,[\text{nm}]$. Silicon's 1.12 eV band gap means light beyond about 1,107 nm cannot free electrons.`,
    lesson: "pl15-l04",
  },
  {
    id: "pl15-uncertainty",
    name: "Heisenberg's uncertainty principle",
    tex: String.raw`\Delta x\,\Delta p \geq \frac{\hbar}{2}`,
    vars: [
      { sym: "\\Delta x", meaning: "Spread in position", unit: "m" },
      { sym: "\\Delta p", meaning: "Spread in momentum (mass × velocity)", unit: "kg·m/s" },
      { sym: "\\hbar", meaning: "Reduced Planck constant, 1.055 × 10⁻³⁴", unit: "J·s" },
    ],
    explanation: md`An electron confined to an atom ($10^{-10}$ m) has a velocity spread of at least about 580 km/s; a 0.1 kg ball confined to 1 mm, about $5\times10^{-31}$ m/s. A property of quantum states, not of instruments.`,
    lesson: "pl15-l04",
  },
  {
    id: "pl15-hubble-law",
    name: "Hubble-Lemaître law",
    tex: String.raw`v = H_0\, d`,
    vars: [
      { sym: "v", meaning: "Recession speed of a distant galaxy", unit: "km/s" },
      { sym: "H_0", meaning: "Hubble constant, about 67 to 73", unit: "km/s per Mpc" },
      { sym: "d", meaning: "Distance to the galaxy", unit: "Mpc" },
    ],
    explanation: md`$1/H_0$ (the Hubble time) is about 14 billion years for $H_0 = 70$, close to the 13.8 billion from full models. The two measured values of $H_0$ disagree: the Hubble tension.`,
    lesson: "pl15-l04",
  },
];

export default formulas;
