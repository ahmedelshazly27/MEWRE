import { md } from "../../schema";

const cheatSheet = md`# PL18 Technology, computing and AI: cheat sheet

## Conventions

- **Evidence labels:** proven (a mathematical theorem), solid (well-documented observation), aphorism (a respected saying, not a testable law), contested (experts disagree).
- **Numbers:** route lengths, context windows and adoption rates in examples are **illustrative**; chip transistor counts are approximate, as commonly reported.

## What a computer is (lesson 1)

- **Turing machine (1936):** a head reads and writes symbols on a tape by a finite rule table; it can compute anything computable.
- **Universal machine:** one machine reads another's description as data and imitates it; this is why software exists.
- **Stored program (von Neumann, 1945):** programs live in the same memory as data; nearly every computer since.
- **Church-Turing thesis:** every effective method is a Turing machine computation. A thesis, never contradicted, not a theorem.
- **Halting problem (proven):** no program decides for all programs whether they stop; no tool can find every bug.
- **Big O:** how work grows with input size $n$. At scale, growth beats raw speed.
- **P versus NP (open):** if answers are quick to check, are they quick to find? Clay Millennium Prize, USD 1 million.

| Growth | Steps for $n = 10^6$ | Example |
|---|---|---|
| $\log n$ | about 20 | Binary search |
| $n$ | $10^6$ | Total every invoice |
| $n\log n$ | about $2\times10^7$ | Efficient sort |
| $n^2$ | $10^{12}$ | Compare every pair |
| $2^n$ | impossible | Try every subset |

- **Speed-up rule:** 1,000 times faster hardware adds about 10 items to a $2^n$ problem.

## Information and the internet (lesson 2)

- **Bit (Shannon, 1948):** information is resolved uncertainty; $\log_2 N$ bits pick one of $N$ equal options.
- **Entropy:** average surprise per symbol; predictable data compresses; nothing lossless beats it.
- **Channel capacity:** every noisy channel has a hard speed limit set by bandwidth and signal-to-noise.
- **Packet switching (Baran, Davies, 1960s):** messages cut into addressed packets over shared links.
- **IP** addresses and forwards (best effort); **TCP** checks, resends and orders.
- **DNS:** names to IP addresses.
- **Undersea fibre** carries nearly all intercontinental traffic (often quoted as about 99 %; approximate).
- **Internet versus web:** internet = network of networks (TCP/IP 1983); web = linked pages on it (Berners-Lee, CERN, 1989).
- **Latency versus bandwidth:** delay is distance and queues; bandwidth is lanes. More lanes do not shorten the road.
- **Myth:** "built to survive nuclear war" is one overstated strand; ARPANET mainly shared research computers.

## How technology changes (lesson 3)

| Idea | Statement | Origin | Evidence |
|---|---|---|---|
| **Moore's law** | Transistors per chip double about every 2 years | Gordon Moore, 1965 (1 year), 1975 (2 years) | Solid observation, partly self-fulfilling; slowing |
| **Dennard scaling** | Smaller transistors use proportionally less power | Dennard and colleagues, 1974 | Ended mid-2000s: clock speeds stalled |
| **S-curve** | Slow, fast, saturating adoption | Ryan and Gross 1943; Rogers 1962 | Solid pattern, weak forecaster |
| **Adopter groups** | 2.5, 13.5, 34, 34, 16 % | Rogers | A bell-curve convention, not data |
| **Amara's law** | Overestimate short run, underestimate long run | Roy Amara (date unclear) | Aphorism with good examples |
| **Kranzberg's first law** | Technology is neither good nor bad; nor is it neutral | Melvin Kranzberg, 1986 | Aphorism from history |
| **Kranzberg's second law** | Invention is the mother of necessity | Kranzberg, 1986 | Aphorism |

- **"18 months"** is not Moore's figure.
- **"3 nm"** chip names are marketing labels, not physical sizes.

## AI and language models (lesson 4)

- **1956 Dartmouth:** the field is named (McCarthy, Minsky, Rochester, Shannon).
- **Symbolic AI:** human-written rules (expert systems, 1980s); transparent but brittle.
- **AI winters:** about 1974 to 1980 and late 1980s to early 1990s; Amara's law in action.
- **2012 AlexNet:** data (ImageNet) + GPUs + better methods = deep learning works.
- **2017 transformer:** attention lets each token weigh every other; basis of LLMs.
- **2022 ChatGPT:** AI reaches the public.
- **How an LLM writes:** tokens in, probabilities for the next token, sample one, repeat.
- **Training:** pretraining on vast text (predict the next token), then fine-tuning with human feedback (RLHF).
- **Scaling laws:** error falls predictably with more parameters, data and compute.

| Limit | Cause | Defence |
|---|---|---|
| **Hallucination** | Plausible, not verified | Ground in sources; verify every fact |
| **Knowledge cut-off** | Trained once | Give current documents |
| **Context limits** | Fixed window | Split; ask about sections |
| **Brittle reasoning** | Pattern prediction | Show steps; use tools for numbers |
| **Bias** | Training data | Test outputs, including in Arabic |
| **Sycophancy** | Agreeable answers rated well | Ask for the opposing case |

- **Check in proportion to stakes:** low (read it), medium (spot-check), high (verify everything, human signs off).

## Formulas

| Quantity | Formula | Where |
|---|---|---|
| Information in a choice | $I = \log_2 N$ | Lesson 2 |
| Entropy | $H = -\sum p_i\log_2 p_i$ | Lesson 2 |
| Channel capacity | $C = B\log_2(1 + S/N)$ | Lesson 2 |
| Latency floor | $t = d/v$, $v \approx 200{,}000$ km/s | Lesson 2 |
| Transfer time | size in bits / bandwidth | Lesson 2 |
| Doubling | $N = N_0\,2^{(t - t_0)/T}$ | Lesson 3 |
| Logistic S-curve | $f = 1/(1 + e^{-r(t - t_0)})$ | Lesson 3 |

## Say it well

- "Turing showed some questions no computer will ever answer, and complexity shows many we cannot answer fast."
- "Shannon defined information as surprise: the less expected the message, the more bits it carries."
- "The internet is a postal system for tiny envelopes."
- "Moore's law was an observation that became the industry's plan, and it is slowing."
- "We overestimate a technology in two years and underestimate it in ten."
- "Technology is neither good nor bad, nor is it neutral: the question is under what rules."
- "A language model is a superb next-word predictor: fluent is not the same as true."
`;

export default cheatSheet;
