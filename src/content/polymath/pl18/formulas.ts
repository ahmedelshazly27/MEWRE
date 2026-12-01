import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl18-bits",
    name: "Information in a choice among equally likely options",
    tex: String.raw`I = \log_2 N`,
    vars: [
      { sym: "I", meaning: "Information needed to pick one option", unit: "bits" },
      { sym: "N", meaning: "Number of equally likely options", unit: "dimensionless" },
    ],
    explanation: md`Each yes-or-no answer halves the options, so picking one of $N$ needs $\log_2 N$ answers. 2 options: 1 bit; 256 options: 8 bits (one byte); 26 letters: 4.7 bits.`,
    lesson: "pl18-l02",
  },
  {
    id: "pl18-entropy",
    name: "Shannon entropy",
    tex: String.raw`H = -\sum_i p_i \log_2 p_i`,
    vars: [
      { sym: "H", meaning: "Average information per symbol of the source", unit: "bits per symbol" },
      { sym: "p_i", meaning: "Probability of symbol i", unit: "dimensionless" },
    ],
    explanation: md`Rare symbols carry more information ($-\log_2 p$), and entropy averages over them. A fair coin has $H = 1$ bit; a 90/10 sensor about 0.47 bits; a 99/1 one about 0.08 bits. Shannon (1948) proved no lossless compression can beat $H$ on average.`,
    lesson: "pl18-l02",
  },
  {
    id: "pl18-shannon-hartley",
    name: "Shannon-Hartley channel capacity",
    tex: String.raw`C = B \log_2\left(1 + \frac{S}{N}\right)`,
    vars: [
      { sym: "C", meaning: "Maximum error-free data rate (channel capacity)", unit: "bit/s" },
      { sym: "B", meaning: "Bandwidth of the channel", unit: "Hz" },
      { sym: "S/N", meaning: "Signal-to-noise power ratio (linear, not dB)", unit: "dimensionless" },
    ],
    explanation: md`Every noisy channel has a speed limit. Doubling bandwidth doubles capacity; improving signal-to-noise helps only logarithmically. Example: $B = 1$ MHz, $S/N = 1{,}000$ (30 dB) gives about 10 Mbit/s.`,
    lesson: "pl18-l02",
  },
  {
    id: "pl18-latency",
    name: "Propagation delay and transfer time",
    tex: String.raw`t_{\text{prop}} = \frac{d}{v}, \qquad t_{\text{transfer}} = \frac{\text{size}}{\text{bandwidth}}`,
    vars: [
      { sym: "t_{\\text{prop}}", meaning: "One-way propagation delay (latency floor)", unit: "s" },
      { sym: "d", meaning: "Length of the cable route", unit: "km" },
      { sym: "v", meaning: "Signal speed in fibre, about 200,000", unit: "km/s" },
      { sym: "t_{\\text{transfer}}", meaning: "Time to push the data through the link", unit: "s" },
    ],
    explanation: md`Latency is set by distance (about 5 ms per 1,000 km of fibre, one way) plus router queues; transfer time by size in bits over bandwidth in bit/s. Remember 1 byte $= 8$ bits. More bandwidth shortens transfers but not the propagation delay.`,
    lesson: "pl18-l02",
  },
  {
    id: "pl18-doubling",
    name: "Exponential doubling (Moore's law form)",
    tex: String.raw`N(t) = N_0 \cdot 2^{(t - t_0)/T}`,
    vars: [
      { sym: "N(t)", meaning: "Quantity at time t (for example transistors per chip)", unit: "count" },
      { sym: "N_0", meaning: "Quantity at the start year", unit: "count" },
      { sym: "t_0", meaning: "Start year", unit: "year" },
      { sym: "T", meaning: "Doubling time (about 2 for Moore's law since 1975)", unit: "years" },
    ],
    explanation: md`Ten doublings multiply by $2^{10} \approx 1{,}000$. From 2,300 transistors in 1971 with $T = 2$, the formula gives about 77 billion for 2021, close to the largest real chips.`,
    lesson: "pl18-l03",
  },
  {
    id: "pl18-logistic",
    name: "Logistic S-curve of adoption",
    tex: String.raw`f(t) = \frac{1}{1 + e^{-r(t - t_0)}}`,
    vars: [
      { sym: "f(t)", meaning: "Share of the eventual market that has adopted", unit: "fraction" },
      { sym: "r", meaning: "Growth rate", unit: "1/year" },
      { sym: "t_0", meaning: "Midpoint year (50 % adoption)", unit: "year" },
    ],
    explanation: md`Slow start, fast middle, saturation. Going from 10 % to 90 % takes $2\ln 9/r \approx 4.4/r$ years. Fitting it early is unreliable because the ceiling and midpoint are unknown.`,
    lesson: "pl18-l03",
  },
];

export default formulas;
