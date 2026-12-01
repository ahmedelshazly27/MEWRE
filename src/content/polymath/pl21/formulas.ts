import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "pl21-equal-temperament",
    name: "Equal-tempered pitch",
    tex: String.raw`f_n = f_0 \cdot 2^{n/12}`,
    vars: [
      { sym: "f_n", meaning: "Frequency of the note n semitones above the reference", unit: "Hz" },
      { sym: "f_0", meaning: "Reference frequency (concert A is 440 Hz)", unit: "Hz" },
      { sym: "n", meaning: "Number of semitones above the reference (negative for below)", unit: "semitones" },
    ],
    explanation: md`Western equal temperament divides the octave (a doubling of frequency) into 12 equal semitones, each a ratio of $2^{1/12} \approx 1.0595$. So $n = 12$ gives exactly $2f_0$, and the fifth ($n = 7$) gives $1.4983 f_0$, about 2 cents flat of the pure 3:2. Maqam intervals such as the neutral third fall between these steps.`,
    lesson: "pl21-l04",
  },
];

export default formulas;
