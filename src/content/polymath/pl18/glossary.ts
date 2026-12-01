import { md, type GlossaryTerm } from "../../schema";

const glossary: GlossaryTerm[] = [
  // l01
  { id: "pl18-turing-machine", en: "Turing machine", ar: "آلة تورنغ", definition: md`Turing's 1936 model of computation: a head reading and writing symbols on an unlimited tape by a finite rule table.`, lesson: "pl18-l01", category: "technical" },
  { id: "pl18-universal-machine", en: "Universal machine (stored program)", ar: "الآلة الشاملة (البرنامج المخزَّن)", definition: md`A machine that reads another machine's description as data and imitates it: the basis of software.`, lesson: "pl18-l01", category: "technical" },
  { id: "pl18-algorithm", en: "Algorithm", ar: "خوارزمية", definition: md`A precise, finite recipe of steps for a task. The word comes from the name of the ninth-century Baghdad scholar al-Khwarizmi.`, lesson: "pl18-l01", category: "technical" },
  { id: "pl18-halting-problem", en: "Halting problem", ar: "مسألة التوقف", definition: md`Turing's proof that no program can decide, for all programs and inputs, whether a program will stop.`, lesson: "pl18-l01", category: "technical" },
  { id: "pl18-big-o", en: "Big O notation", ar: "ترميز O الكبير (رتبة التعقيد)", definition: md`A description of how an algorithm's work grows with input size $n$, such as $O(n)$, $O(n^2)$ or $O(2^n)$.`, lesson: "pl18-l01", category: "technical" },
  { id: "pl18-p-vs-np", en: "P versus NP", ar: "مسألة P مقابل NP", definition: md`The open question whether every problem whose answers can be checked quickly can also be solved quickly.`, lesson: "pl18-l01", category: "technical" },
  // l02
  { id: "pl18-bit", en: "Bit", ar: "بت (رقم ثنائي)", definition: md`The unit of information: what is learned when a choice between two equally likely options is settled.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-entropy", en: "Shannon entropy", ar: "إنتروبيا شانون (اعتلاج المعلومات)", definition: md`Average information per symbol of a source, $H = -\sum p\log_2 p$; the limit of lossless compression.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-channel-capacity", en: "Channel capacity", ar: "سعة القناة", definition: md`The maximum error-free data rate of a noisy channel, set by bandwidth and signal-to-noise ratio.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-packet-switching", en: "Packet switching", ar: "تبديل الحزم", definition: md`Splitting messages into small addressed packets that travel independently over shared links and are reassembled at the destination.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-tcp-ip", en: "TCP/IP", ar: "بروتوكول التحكم بالنقل/بروتوكول الإنترنت", definition: md`The internet's core protocols: IP addresses and forwards packets; TCP makes delivery reliable and ordered.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-dns", en: "Domain Name System (DNS)", ar: "نظام أسماء النطاقات", definition: md`The internet's directory that translates names such as website addresses into numeric IP addresses.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-latency", en: "Latency", ar: "زمن التأخير (الكمون)", definition: md`The time for data to travel from sender to receiver, set mainly by distance and router queues.`, lesson: "pl18-l02", category: "technical" },
  { id: "pl18-bandwidth", en: "Bandwidth (throughput)", ar: "عرض النطاق (معدل النقل)", definition: md`How many bits per second a link can carry. In signal engineering, also the range of frequencies in hertz.`, lesson: "pl18-l02", category: "technical" },
  // l03
  { id: "pl18-moore-law", en: "Moore's law", ar: "قانون مور", definition: md`Gordon Moore's observation (1965, revised 1975) that transistors per chip double about every two years.`, lesson: "pl18-l03", category: "technical" },
  { id: "pl18-dennard-scaling", en: "Dennard scaling", ar: "قاعدة دينارد للتصغير", definition: md`The 1974 finding that smaller transistors use proportionally less power; it broke down in the mid-2000s, stalling clock speeds.`, lesson: "pl18-l03", category: "technical" },
  { id: "pl18-s-curve", en: "S-curve of adoption", ar: "منحنى الانتشار على شكل S", definition: md`The logistic pattern of technology adoption: slow start, rapid growth, saturation.`, lesson: "pl18-l03", category: "technical" },
  { id: "pl18-diffusion", en: "Diffusion of innovations", ar: "انتشار الابتكارات", definition: md`Everett Rogers's theory (1962) of how new ideas spread through adopter groups from innovators to laggards.`, lesson: "pl18-l03", category: "technical" },
  { id: "pl18-amara-law", en: "Amara's law", ar: "قانون أمارا", definition: md`We overestimate a technology's effect in the short run and underestimate it in the long run (attributed to Roy Amara).`, lesson: "pl18-l03", category: "technical" },
  { id: "pl18-kranzberg-laws", en: "Kranzberg's laws", ar: "قوانين كرانزبرغ", definition: md`Six laws of the historian Melvin Kranzberg (1986); the first: technology is neither good nor bad; nor is it neutral.`, lesson: "pl18-l03", category: "technical" },
  // l04
  { id: "pl18-machine-learning", en: "Machine learning", ar: "تعلّم الآلة", definition: md`Building systems that learn patterns from examples by adjusting parameters, instead of following hand-written rules.`, lesson: "pl18-l04", category: "technical" },
  { id: "pl18-neural-network", en: "Neural network (deep learning)", ar: "الشبكة العصبية (التعلّم العميق)", definition: md`A model made of layers of simple connected units with adjustable weights; deep learning uses many layers.`, lesson: "pl18-l04", category: "technical" },
  { id: "pl18-transformer", en: "Transformer", ar: "المحوِّل (بنية الترانسفورمر)", definition: md`The 2017 neural-network architecture based on attention that underlies modern large language models.`, lesson: "pl18-l04", category: "technical" },
  { id: "pl18-llm", en: "Large language model (LLM)", ar: "نموذج لغوي كبير", definition: md`A transformer trained on vast text to predict the next token, then fine-tuned to follow instructions.`, lesson: "pl18-l04", category: "technical" },
  { id: "pl18-hallucination", en: "Hallucination (AI)", ar: "الهلوسة (في الذكاء الاصطناعي)", definition: md`A fluent, confident but false output from a language model, such as an invented fact, citation or number.`, lesson: "pl18-l04", category: "technical" },
];

export default glossary;
