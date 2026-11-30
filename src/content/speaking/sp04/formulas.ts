import { md, type Formula } from "../../schema";

const formulas: Formula[] = [
  {
    id: "sp04-filler-rate",
    name: "Filler rate",
    tex: String.raw`r = \frac{N_f}{t / 60}`,
    vars: [
      { sym: "r", meaning: "Filler rate", unit: "fillers per minute" },
      { sym: "N_f", meaning: "Fillers and verbal tics counted on the recording", unit: "count" },
      { sym: "t", meaning: "Length of the recording", unit: "s" },
    ],
    explanation: md`Count every "uh", "um" and habitual tic ("basically", "like", "you know") on a recording and divide by the minutes spoken. Use it to track **your own** progress on similar prompts; there is no research-backed universal target. Always compare rates, not raw counts, because recordings differ in length.`,
    lesson: "sp04-l03",
  },
];

export default formulas;
