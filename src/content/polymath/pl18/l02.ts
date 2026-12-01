import { md, type Lesson } from "../../schema";

const lesson: Lesson = {
  id: "pl18-l02",
  title: "Information and the internet: Shannon's bit and the packet",
  summary:
    "Claude Shannon's 1948 theory that measures information in bits, as resolved uncertainty, and sets a hard speed limit on every channel; then how the internet actually moves a message: packets, TCP/IP, routers, DNS and undersea cables, why distance means delay, and why the web is not the internet.",
  minutes: 30,
  takeaway:
    "Information is surprise measured in bits, and the internet moves it by chopping every message into addressed packets that find their own way across shared networks and are reassembled at the end.",
  apply:
    "Next time a video call with a colleague abroad lags, estimate the round trip from distance (about 1 ms per 100 km of fibre, there and back) and compare it with what you feel. Then explain to one person why a bigger bandwidth package would not fix delay.",
  objectives: [
    "You can define a bit and compute the information in a choice among equally likely options and the entropy of an uneven source.",
    "You can explain packet switching, what TCP and IP each do, and what DNS does when you type a web address.",
    "You can estimate latency from distance and transfer time from file size and bandwidth, and tell the two apart.",
    "You can tell the internet from the web and give the main dates of each.",
  ],
  concepts: [
    { id: "pl18.bit", name: "The bit and information as surprise", description: "Shannon (1948): information is the reduction of uncertainty. One bit resolves a choice between two equally likely options; a choice among N equally likely options carries log2 N bits.", competency: "pl-tech", related: ["pl18.entropy", "pl18.channel-capacity"] },
    { id: "pl18.entropy", name: "Shannon entropy", description: "The average information per symbol of a source, H = minus the sum of p log2 p. Predictable sources have low entropy and compress well; it sets the limit for lossless compression.", competency: "pl-tech", related: ["pl18.bit"] },
    { id: "pl18.channel-capacity", name: "Channel capacity", description: "Every noisy channel has a maximum error-free data rate, set by its bandwidth and signal-to-noise ratio (Shannon-Hartley). Engineering can approach it but not beat it.", competency: "pl-tech", related: ["pl18.bit", "pl18.latency-bandwidth"] },
    { id: "pl18.packet-switching", name: "Packet switching and TCP/IP", description: "Messages are split into small addressed packets that travel independently through shared routers and are reassembled at the destination. IP addresses and routes packets; TCP makes delivery reliable and ordered.", competency: "pl-tech", related: ["pl18.latency-bandwidth", "pl07.network-effects"] },
    { id: "pl18.latency-bandwidth", name: "Latency versus bandwidth", description: "Latency is how long one bit takes to arrive (bounded by distance and the speed of light in fibre); bandwidth is how many bits per second flow. More bandwidth does not reduce latency.", competency: "pl-tech", related: ["pl18.packet-switching", "pl18.channel-capacity"] },
  ],
  sections: [
    {
      layer: "theory",
      title: "Shannon's information and the packet idea",
      blocks: [
        {
          kind: "callout",
          tone: "why",
          title: "Why this matters for you",
          md: md`Smart meters, SCADA links to remote substations, a Shagaya plant reporting to a control centre, a start-up's cloud dashboard: all of it is information moving over networks. When someone says "we need more bandwidth" or "the data link is the bottleneck", you should know whether the problem is **how much** can flow, **how fast** one message arrives, or **how noisy** the channel is. These are different problems with different fixes, and Shannon gave us the language for them.`,
        },
        {
          kind: "md",
          md: md`### The puzzle

You send a voice note from Kuwait to a friend in London. Within a second it is there, intact, even though it crossed several countries, an undersea cable and dozens of machines owned by companies that have never heard of you. Nobody reserved a line for you. **How can millions of strangers share the same cables without their messages getting mixed up, and how much can one cable carry?** Two ideas answer this: Shannon's measure of information (1948) and the packet (1960s).`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who was Claude Shannon?",
          md: md`**Claude Shannon** (1916 to 2001) was an American mathematician and engineer. In 1937, as a master's student at MIT, he showed that the true-or-false algebra of the nineteenth-century logician George Boole could describe electrical switching circuits, so circuits could do logic: the basis of digital electronics. He then worked at **Bell Labs**, the research arm of the American telephone monopoly AT&T, which had a huge practical question: how to send more calls through the same wires without errors. In 1948, just after the Second World War, during which he had worked on cryptography and fire-control systems, he published "A Mathematical Theory of Communication", which founded **information theory**. He was also famous for building juggling machines and a mechanical mouse that learned a maze.`,
        },
        {
          kind: "md",
          md: md`### Idea 1: the bit, information as resolved uncertainty

| | |
|---|---|
| **Statement to memorise** | "Information is surprise. One **bit** is what you learn when a choice between two equally likely options is settled." |
| **Origin** | Shannon, 1948. He credited the word "bit" (binary digit) to his Bell Labs colleague John Tukey. |
| **Mechanism** | Each yes-or-no answer halves the possibilities. To pick one of $N$ equally likely options you need $\log_2 N$ halvings. Meaning is deliberately left out: Shannon measured how many possibilities a message rules out, not what it means. |
| **Evidence strength** | **Proven mathematics**, and the working basis of every phone, modem and storage device. |
| **Example** | One letter of a 26-letter alphabet, if all were equally likely: $\log_2 26 = 4.7$ bits. A card from a 64-square chessboard: exactly 6 bits (6 yes-or-no questions). |
| **Example from your world** | "Tomorrow will be sunny in Kuwait" in July carries almost no information: you knew it. "There will be a dust storm tomorrow" carries much more, because it was less likely. |
| **Non-example** | A long report full of what everyone already knows has many characters but little information in Shannon's sense. Length is not information. |
| **Say it well** | "Shannon defined information as surprise: the less expected the message, the more bits it carries." |`,
        },
        { kind: "equation", formula: "pl18-bits" },
        {
          kind: "md",
          md: md`When options are not equally likely, the average information per symbol is the **entropy** of the source. A source that is very predictable has low entropy, and that is why it **compresses**: zip files, JPEG and MP3 all exploit predictability. Shannon proved that no lossless compression can go below the entropy on average.`,
        },
        { kind: "equation", formula: "pl18-entropy" },
        {
          kind: "md",
          md: md`### Idea 2: every channel has a speed limit

Shannon's second great result: any channel with noise (a copper wire, a radio link, an optical fibre) has a maximum rate, the **channel capacity**, at which data can be sent with as few errors as you like. Below it, clever coding can make errors vanishingly rare; above it, no coding can. The Shannon-Hartley form ties capacity to the **bandwidth** of the channel (the range of frequencies, in hertz) and the **signal-to-noise ratio**.

This turned communication engineering from trial and error into a target. Mobile networks from 3G to 5G, Wi-Fi and deep-space probes use error-correcting codes that come close to Shannon's limit.`,
        },
        { kind: "equation", formula: "pl18-shannon-hartley" },
        {
          kind: "explain",
          prompt: "Why does the message 'dust storm tomorrow' carry more information than 'sunny tomorrow' in a Kuwaiti July, in Shannon's sense?",
          answer: "Shannon measures information by how much uncertainty a message removes, which depends on how unlikely it was. Sunny July days are near certain, so the message rules out almost nothing. A dust storm is less likely, so learning it rules out much more and carries more bits, whatever either message means to you.",
        },
        {
          kind: "timeline",
          title: "From information theory to the web",
          events: [
            { year: 1948, label: "Shannon's theory of communication", detail: "The bit, entropy and channel capacity." },
            { year: 1958, label: "ARPA founded in the US", detail: "A response to the Soviet Sputnik satellite of 1957." },
            { year: 1965, label: "Packets proposed", detail: "Paul Baran (RAND, from about 1960 to 1964) and Donald Davies (UK, who coined the word 'packet' in 1965 to 1966) independently." },
            { year: 1969, label: "ARPANET's first message", detail: "Between UCLA and the Stanford Research Institute, 29 October." },
            { year: 1974, label: "Cerf and Kahn publish TCP", detail: "A protocol to join different networks into one: an inter-net." },
            { year: 1983, label: "ARPANET switches to TCP/IP", detail: "1 January; the Domain Name System is also designed this year." },
            { year: 1989, label: "Berners-Lee proposes the web", detail: "At CERN, near Geneva." },
            { year: 1993, label: "CERN releases the web freely", detail: "The web software is put in the public domain; use explodes." },
          ],
          caption: "Anchor dates: 1948 (Shannon), 1969 (ARPANET), 1983 (TCP/IP), 1989 (the web).",
        },
        {
          kind: "callout",
          tone: "context",
          title: "What were the Cold War and ARPA?",
          md: md`The **Cold War** (about 1947 to 1991) was the long rivalry between the United States and the Soviet Union (the USSR, a communist state centred on Russia) after the Second World War. They never fought each other directly but competed in weapons, space, science and influence. In October 1957 the Soviets launched **Sputnik**, the first artificial satellite, and Americans feared they were falling behind. In 1958 the US Department of Defense created **ARPA** (the Advanced Research Projects Agency, later DARPA) to fund ambitious research. ARPA paid for the **ARPANET**, a network linking university and research computers so scarce computing power could be shared. It became the seed of the internet.`,
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who invented packets and TCP/IP?",
          md: md`**Paul Baran**, an engineer at the RAND Corporation (an American defence think tank), worked in the early 1960s on communication networks that could survive damage, by splitting messages into blocks sent along many routes. **Donald Davies**, at Britain's National Physical Laboratory, came to the same idea independently in 1965 and named the pieces **packets**. ARPANET's designers drew on both. In 1974 **Vint Cerf** and **Bob Kahn**, American computer scientists, published the design that became **TCP/IP**, the common language that lets different networks connect into one internet. Both received the Turing Award, computing's highest prize, in 2004.`,
        },
        {
          kind: "callout",
          tone: "unverified",
          title: "Myth check: 'the internet was built to survive a nuclear war'",
          md: md`Partly a myth. Baran's packet research at RAND was motivated by survivable military communications. But ARPANET itself was funded mainly to let researchers share expensive computers, as several of its leaders later said. Historians describe the survivability story as one strand, often overstated. Say: "packet switching came partly from Cold War research into networks that survive damage."`,
        },
        {
          kind: "md",
          md: md`### Idea 3: packet switching

| | |
|---|---|
| **Statement to memorise** | "The internet does not reserve a line for you. It cuts every message into small addressed **packets** that travel independently through shared machines and are put back together at the end." |
| **Contrast** | The old telephone network used **circuit switching**: a call reserved a whole line end to end for its duration, idle or not. Packets share the line with everyone, so the network is used far more efficiently. |
| **The layers** | **IP** (Internet Protocol) gives every device an address and moves each packet one hop at a time; it does not promise delivery. **TCP** (Transmission Control Protocol) numbers the packets, checks they all arrived, asks for missing ones again and puts them in order. Applications (web, email, WhatsApp) sit on top. |
| **Routers** | Specialised computers that read each packet's destination address and pass it to the next router closer to it, typically 10 to 20 hops for an international request. |
| **DNS** | The **Domain Name System** turns a name like a ministry website into the numeric IP address the routers need: the internet's phone book. |
| **The physical layer** | Most traffic between continents travels through **submarine fibre-optic cables** on the seabed, not satellites. The often-quoted figure is about 99 % of intercontinental data; treat it as approximate. |
| **Example from your world** | A Shagaya plant's monitoring data reaches a cloud server in Europe as packets crossing a Gulf landing station, an undersea cable and several routers, and any lost packet is resent by TCP. |
| **Say it well** | "The internet is a postal system for tiny envelopes: your message is cut into packets, each finds its own way, and the other end reassembles them." |`,
        },
        {
          kind: "flow",
          title: "What happens when you open a website",
          steps: [
            { label: "DNS lookup", detail: "The name is translated into an IP address." },
            { label: "TCP connection", detail: "Your device and the server agree to talk and number the packets." },
            { label: "Request split into packets", detail: "Each packet carries the destination IP address." },
            { label: "Routers forward hop by hop", detail: "Through local networks, a national gateway and undersea cables." },
            { label: "Server replies in packets", detail: "Lost packets are detected and resent by TCP." },
            { label: "Reassembled and shown", detail: "Your browser puts the page together." },
          ],
          caption: "Simplified. Secure sites add an encryption handshake (TLS) after the TCP connection.",
        },
        {
          kind: "explain",
          prompt: "Why is packet switching more efficient than reserving a line for each conversation, and what is the price paid?",
          answer: "Conversations are mostly silence and bursts, so a reserved line sits idle most of the time. Packets let many users fill the gaps in the same cables. The price is that delivery is not guaranteed or evenly timed: packets can be delayed, reordered or lost, so TCP must check, resend and reorder, and congestion causes variable delay.",
        },
        {
          kind: "callout",
          tone: "context",
          title: "Who is Tim Berners-Lee, and what is CERN?",
          md: md`**CERN** is the European Organization for Nuclear Research, a large particle-physics laboratory on the French-Swiss border near Geneva, founded in 1954 by European states. Thousands of scientists from many countries shared documents across incompatible computers. In March 1989 **Tim Berners-Lee**, a British computer scientist working there, proposed a system of linked documents. By 1991 he had built the first web browser, web server and the three standards still used today: **HTML** (page format), **URL** (addresses) and **HTTP** (the request rules). In 1993 CERN made the software free for anyone. He was knighted in 2004 and received the Turing Award in 2016.`,
        },
        {
          kind: "md",
          md: md`### The web is not the internet

The **internet** (from the 1970s and 1980s) is the network of networks that moves packets. The **web** (from 1989 to 1991) is one application running on it: pages linked by URLs and fetched with HTTP. Email, WhatsApp calls, online games and SCADA links over a VPN use the internet without being the web.`,
        },
        { kind: "sources", refs: ["pl18-r3", "pl18-r4", "pl18-r5"] },
      ],
    },
    {
      layer: "applied",
      title: "Bits, delay and throughput with real numbers",
      blocks: [
        {
          kind: "md",
          md: md`### Latency versus bandwidth

Two different numbers describe a connection, and people confuse them all the time:

| | **Latency** | **Bandwidth (throughput)** |
|---|---|---|
| **What it is** | Time for one bit to get there (milliseconds) | Bits per second that can flow (Mbit/s) |
| **Set by** | Distance, speed of light in fibre (about 200,000 km/s, two thirds of light's speed in vacuum), router hops, queues | The capacity of the links and how many share them |
| **You feel it in** | Video calls, gaming, remote control of equipment | Downloading large files, streaming video |
| **Picture** | How long the road is | How many lanes it has |

A wider road does not make a long road shorter.`,
        },
        { kind: "equation", formula: "pl18-latency" },
        {
          kind: "worked",
          mode: "worked",
          title: "A call to London and a big download",
          given: md`Kuwait City to London is about 4,600 km in a straight line; real cable routes are longer, say 7,000 km (illustrative). Light in fibre travels about 200,000 km/s. Separately, you download a 4 GB design file over a 50 Mbit/s connection.`,
          steps: [
            { md: md`**Best possible one-way delay:** $4{,}600/200{,}000 = 0.023$ s $= 23$ ms. Round trip: 46 ms.` },
            { md: md`**Along the illustrative route:** $7{,}000/200{,}000 = 35$ ms one way, 70 ms round trip, before router queues add more. Real measured round trips are typically somewhat higher.` },
            { md: md`**Download time:** 4 GB $= 4\times10^9 \times 8 = 3.2\times10^{10}$ bits. At $5\times10^7$ bit/s: $3.2\times10^{10}/5\times10^7 = 640$ s, about 11 minutes.` },
            { md: md`**What would help which?** Doubling bandwidth halves the download (320 s) but leaves the 70 ms delay unchanged. Only a shorter path, or a server closer to you, cuts latency.` },
          ],
          result: md`About 70 ms round trip to London on the illustrative route and about 11 minutes for the file. Delay is physics and geography; download time is capacity. That is why big platforms put servers in the Gulf: not for more bandwidth, but to be closer.`,
        },
        {
          kind: "worked",
          mode: "faded",
          title: "Your turn: entropy and channel capacity",
          given: md`(a) A sensor reports "normal" 90 % of the time and "alarm" 10 %. (b) A radio link has bandwidth $B = 1$ MHz and a signal-to-noise ratio $S/N = 1{,}000$ (30 dB).`,
          steps: [
            { md: md`(a) $H = -(0.9\log_2 0.9 + 0.1\log_2 0.1) = 0.9\times0.152 + 0.1\times3.32$.` },
            { md: md`$H = 0.137 + 0.332 = 0.47$ bits per report, under half a bit, though each report takes one binary digit to send naively.`, hidden: true, check: { prompt: "Entropy of the sensor (bits per report)", answer: 0.47, tolerance: { abs: 0.01 }, unit: "bits" } },
            { md: md`(b) $C = B\log_2(1 + S/N) = 10^6 \times \log_2(1{,}001)$, and $\log_2 1{,}001 \approx 9.97$.` },
            { md: md`$C \approx 9.97\times10^6$ bit/s, about 10 Mbit/s.`, hidden: true, check: { prompt: "Capacity of the link (Mbit/s)", answer: 9.97, tolerance: { abs: 0.1 }, unit: "Mbit/s" } },
          ],
          result: md`The sensor's stream could in principle be compressed to under half its naive size, because it is predictable. The radio link can never carry more than about 10 Mbit/s error-free, whatever the equipment vendor promises, unless bandwidth or signal-to-noise improves.`,
        },
      ],
    },
    {
      layer: "field",
      title: "Talking about networks without getting it wrong",
      blocks: [
        {
          kind: "callout",
          tone: "pitfall",
          title: "Common misconceptions",
          md: md`- **"The internet and the web are the same."** The web is one service on the internet.
- **"Data goes by satellite."** Almost all intercontinental traffic goes through undersea fibre; satellites serve remote places and ships, and new low-orbit constellations are growing.
- **"Faster internet means less lag."** A bigger package raises bandwidth; lag (latency) is mostly distance and congestion.
- **"Information means meaning."** In Shannon's sense it means surprise. A predictable long report has little information.
- **"The cloud is somewhere abstract."** The cloud is other people's computers in data centres at specific places, under specific countries' laws, which matters for government data.`,
        },
        {
          kind: "question",
          question: {
            id: "pl18-l02-p1",
            type: "short",
            prompt: md`A contractor proposes to monitor a remote PV plant from a control centre abroad and says: "We will buy a 1 Gbit/s link, so the control commands will arrive instantly." In 80 to 130 words, explain to your director what that link does and does not solve, using latency, bandwidth and packets.`,
            rubric: [
              "Distinguishes bandwidth (amount per second) from latency (delay per message).",
              "States that more bandwidth does not reduce delay set by distance and the speed of light in fibre, with an order-of-magnitude figure (tens of milliseconds over thousands of km).",
              "Mentions that packets can be delayed or lost and must be resent, so timing varies.",
              "Draws a practical implication (keep time-critical control local, use the remote link for monitoring, or ask for latency guarantees).",
              "Clear, non-technical wording suited to a director, 80 to 130 words.",
            ],
            modelAnswer: md`"The 1 Gbit/s link gives us a lot of capacity: we can send all the plant's data and video without queues. It does not make commands instant. Delay depends mainly on distance: light in fibre covers about 200 km per millisecond, so a control centre several thousand kilometres away is at least tens of milliseconds away each direction, and packets can be delayed or lost and resent when the network is busy. For monitoring and reports that is fine. For fast protection or control actions it is not, so those should stay on local controllers at the plant, and the contract should specify maximum latency and what happens when the link drops."`,
            explanation: md`The key move is separating capacity from delay, then turning it into a design decision: local control, remote monitoring.`,
            concepts: ["pl18.latency-bandwidth", "pl18.packet-switching"],
            difficulty: 2,
          },
        },
        {
          kind: "feynman",
          prompt: "Explain to a curious teenager, without jargon, how a photo you send on WhatsApp gets from Kuwait to a friend in London.",
          keyPoints: [
            "The photo is turned into bits (ones and zeros).",
            "The bits are cut into many small packets, each labelled with the destination address.",
            "Routers pass each packet along, hop by hop, towards the destination; packets can take different paths.",
            "Between countries most packets travel through fibre-optic cables on the seabed, as pulses of light.",
            "At the other end the packets are checked, missing ones are requested again, and the photo is reassembled.",
          ],
        },
        { kind: "xref", to: "pl07.metcalfes-law", note: "Why networks become more valuable as they grow, and why the internet won over rival networks once enough people joined." },
      ],
    },
  ],
  quiz: [
    {
      id: "pl18-l02-q1",
      type: "numeric",
      prompt: md`How many bits of information are needed to pick one of 256 equally likely options?`,
      answer: 8,
      tolerance: { abs: 0.01 },
      unit: "bits",
      explanation: md`$\log_2 256 = 8$: eight yes-or-no questions, which is why a byte (8 bits) has 256 values.`,
      concepts: ["pl18.bit"],
      difficulty: 1,
      diagnostic: true,
    },
    {
      id: "pl18-l02-q2",
      type: "mcq",
      prompt: "In the TCP/IP design, which statement is right?",
      options: [
        "IP guarantees delivery; TCP gives addresses.",
        "IP addresses and forwards packets without guaranteeing delivery; TCP checks, resends and orders them.",
        "TCP is the web; IP is email.",
        "DNS moves the packets between routers.",
      ],
      answer: 1,
      explanation: md`IP is best-effort addressing and forwarding; TCP adds reliability and order on top. DNS translates names into IP addresses.`,
      concepts: ["pl18.packet-switching"],
      difficulty: 1,
    },
    {
      id: "pl18-l02-q3",
      type: "numeric",
      prompt: md`A fibre route is 10,000 km long. Light in fibre travels about 200,000 km/s. What is the minimum round-trip time in milliseconds?`,
      answer: 100,
      tolerance: { rel: 0.03 },
      unit: "ms",
      explanation: md`One way: $10{,}000/200{,}000 = 0.05$ s $= 50$ ms. Round trip: 100 ms, before any router delays.`,
      concepts: ["pl18.latency-bandwidth"],
      difficulty: 1,
    },
    {
      id: "pl18-l02-q4",
      type: "order",
      prompt: "Put these in chronological order.",
      items: [
        "Shannon's 'A Mathematical Theory of Communication'",
        "ARPANET's first message",
        "Cerf and Kahn publish the TCP design",
        "ARPANET switches to TCP/IP",
        "Berners-Lee proposes the World Wide Web",
      ],
      explanation: md`1948, 1969, 1974, 1983, 1989.`,
      concepts: ["pl18.packet-switching", "pl18.bit"],
      difficulty: 2,
    },
    {
      id: "pl18-l02-q5",
      type: "mcq",
      prompt: "A sensor reports the same value 99 % of the time. What does Shannon's theory say about its data stream?",
      options: [
        "It has high entropy and cannot be compressed.",
        "It has low entropy, so it can be compressed far below one bit per report on average.",
        "Its information depends on how important the readings are.",
        "It needs more bandwidth than a random stream.",
      ],
      answer: 1,
      explanation: md`Predictable sources have low entropy ($H \approx 0.08$ bits for a 99/1 split), and entropy sets the compression limit. Shannon's measure ignores importance.`,
      concepts: ["pl18.entropy"],
      difficulty: 2,
    },
    {
      id: "pl18-l02-q6",
      type: "multi",
      prompt: "Which would reduce the delay of a video call between Kuwait and New York? (Select all that apply.)",
      options: [
        "A connection with ten times more bandwidth on both ends",
        "A shorter cable route between the two cities",
        "Less congestion in the routers along the path",
        "Compressing the video more heavily",
      ],
      answer: [1, 2],
      explanation: md`Delay comes from distance (speed of light in fibre) and queues in routers. More bandwidth or compression helps quality and throughput, not the basic delay (heavy compression can even add processing delay).`,
      concepts: ["pl18.latency-bandwidth"],
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "pl18-l02-f1", front: "What is a bit, in Shannon's sense?", back: "The information gained when a choice between two equally likely options is settled.", concepts: ["pl18.bit"] },
    { id: "pl18-l02-f2", front: "Who founded information theory, and when?", back: "Claude Shannon, at Bell Labs, in 1948.", concepts: ["pl18.bit"] },
    { id: "pl18-l02-f3", front: "Why does an unlikely message carry more information (Shannon)?", back: "Because it rules out more possibilities: information is resolved uncertainty, not meaning.", concepts: ["pl18.bit"] },
    { id: "pl18-l02-f4", front: "What does Shannon entropy set a limit on?", back: "How far data can be compressed without loss, on average.", concepts: ["pl18.entropy"] },
    { id: "pl18-l02-f5", front: "Channel capacity (Shannon-Hartley) depends on which two things?", back: "Bandwidth in hertz and the signal-to-noise ratio: C = B log2(1 + S/N).", concepts: ["pl18.channel-capacity"] },
    { id: "pl18-l02-f6", front: "Packet switching versus circuit switching", back: "Packets share links with everyone and travel independently; a circuit reserves a whole line for one call.", concepts: ["pl18.packet-switching"] },
    { id: "pl18-l02-f7", front: "What does TCP add on top of IP?", back: "Reliability: numbering, checking, resending lost packets and putting them in order.", concepts: ["pl18.packet-switching"] },
    { id: "pl18-l02-f8", front: "What does DNS do?", back: "Translates a name such as a website address into the numeric IP address routers use.", concepts: ["pl18.packet-switching"] },
    { id: "pl18-l02-f9", front: "Latency rule of thumb for fibre", back: "About 5 ms per 1,000 km one way (light in fibre is about 200,000 km/s).", concepts: ["pl18.latency-bandwidth"] },
    { id: "pl18-l02-f10", front: "Why does a bigger internet package not fix video-call lag?", back: "It adds bandwidth; lag is latency, set mainly by distance and congestion.", concepts: ["pl18.latency-bandwidth"] },
    { id: "pl18-l02-f11", front: "Which came first, the internet or the web?", back: "The internet (ARPANET 1969, TCP/IP 1983); the web was proposed only in 1989, as one service running on it.", concepts: ["pl18.packet-switching"] },
    { id: "pl18-l02-f12", front: "For a remote PV plant, why keep fast control local even with a great link?", back: "Distance sets a minimum delay and packets can be lost or delayed; only monitoring tolerates that.", concepts: ["pl18.latency-bandwidth"] },
  ],
};

export default lesson;
