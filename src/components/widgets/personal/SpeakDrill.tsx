"use client";

import { useEffect, useRef, useState } from "react";
import { Card, Note, type WidgetProps } from "../ui";

/** Default prompts: everyday, work and opinion questions to answer out loud. */
const DEFAULT_PROMPTS = [
  "Introduce yourself in 60 seconds: who you are, what you do, what you are working on now.",
  "What is the most useful thing you learned this month, and why?",
  "Explain your current project to someone outside your field.",
  "Should Kuwait move faster on solar? Give your view and one reason.",
  "Describe a mistake you made at work and what you changed after it.",
  "What makes a good manager? Take a position.",
  "Recommend a book, film or podcast and say why it is worth the time.",
  "Your boss asks: why is this task late? Answer calmly in 45 seconds.",
  "What would you do with an extra two hours every day?",
  "Explain one idea you find fascinating (a law, a principle, a theory).",
];

const FRAMES: Record<string, string> = {
  PREP: "Point · Reason · Example · Point",
  "Past-Present-Future": "Where it was · where it is · where it is going",
  "What-So what-Now what": "The fact · why it matters · what to do",
  BLUF: "Bottom line first · then the two or three reasons",
};

function strProps(v: unknown): string[] | null {
  return Array.isArray(v) && v.every((x) => typeof x === "string") && v.length ? (v as string[]) : null;
}

/**
 * Speaking drill: a prompt, a short preparation countdown, then a speaking timer with an optional local recording
 * (MediaRecorder; nothing leaves the device), a filler counter and a self-rating.
 */
export default function SpeakDrill({ props }: WidgetProps) {
  const prompts = strProps(props?.prompts) ?? DEFAULT_PROMPTS;
  const prepDefault = typeof props?.prep === "number" ? props.prep : 15;
  const speakDefault = typeof props?.seconds === "number" ? props.seconds : 60;
  const frameDefault = typeof props?.frame === "string" && props.frame in FRAMES ? (props.frame as string) : "PREP";

  const [i, setI] = useState(0);
  const [frame, setFrame] = useState(frameDefault);
  const [prep, setPrep] = useState(prepDefault);
  const [secs, setSecs] = useState(speakDefault);
  const [phase, setPhase] = useState<"idle" | "prep" | "speak" | "done">("idle");
  const [left, setLeft] = useState(0);
  const [fillers, setFillers] = useState(0);
  const [pauses, setPauses] = useState(0);
  const [rating, setRating] = useState<number | null>(null);
  const [record, setRecord] = useState(true);
  const [url, setUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stream = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (phase !== "prep" && phase !== "speak") return;
    if (left <= 0) {
      if (phase === "prep") void startSpeaking();
      else stopSpeaking();
      return;
    }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, left]);

  useEffect(() => () => stream.current?.getTracks().forEach((t) => t.stop()), []);

  async function startSpeaking() {
    setPhase("speak");
    setLeft(secs);
    if (!record) return;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = s;
      const r = new MediaRecorder(s);
      chunks.current = [];
      r.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      r.onstop = () => {
        setUrl(URL.createObjectURL(new Blob(chunks.current, { type: r.mimeType || "audio/webm" })));
        s.getTracks().forEach((t) => t.stop());
      };
      r.start();
      rec.current = r;
      setMicError(null);
    } catch {
      setMicError("Microphone not available: speak anyway and use the counters, or record with your phone's voice memo app.");
    }
  }

  function stopSpeaking() {
    setPhase("done");
    if (rec.current && rec.current.state !== "inactive") rec.current.stop();
    rec.current = null;
  }

  function begin() {
    if (url) URL.revokeObjectURL(url);
    setUrl(null);
    setFillers(0);
    setPauses(0);
    setRating(null);
    if (prep > 0) {
      setPhase("prep");
      setLeft(prep);
    } else void startSpeaking();
  }

  const next = () => {
    setI((x) => (x + 1) % prompts.length);
    setPhase("idle");
  };

  const btn = "rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-surface-2";
  const primary = "rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white hover:opacity-90";

  return (
    <Card title="Speaking drill" subtitle="Read the prompt, plan with the frame during the countdown, then speak out loud until the timer ends. Do not stop to restart.">
      <div className="rounded-lg bg-surface-2 p-3 text-base font-medium">{prompts[i]}</div>
      <div className="mt-2 text-sm text-muted">
        Frame: <b>{frame}</b>: {FRAMES[frame]}
      </div>

      {phase === "idle" && (
        <div className="mt-3 flex flex-wrap items-end gap-3 text-sm">
          <label className="flex flex-col">
            Frame
            <select className="rounded border border-border bg-surface px-2 py-1" value={frame} onChange={(e) => setFrame(e.target.value)}>
              {Object.keys(FRAMES).map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col">
            Prepare (s)
            <input className="w-20 rounded border border-border bg-surface px-2 py-1" type="number" min={0} max={120} value={prep} onChange={(e) => setPrep(Math.max(0, Math.min(120, +e.target.value || 0)))} />
          </label>
          <label className="flex flex-col">
            Speak (s)
            <input className="w-20 rounded border border-border bg-surface px-2 py-1" type="number" min={15} max={600} value={secs} onChange={(e) => setSecs(Math.max(15, Math.min(600, +e.target.value || 60)))} />
          </label>
          <label className="flex items-center gap-1.5">
            <input type="checkbox" checked={record} onChange={(e) => setRecord(e.target.checked)} /> Record (stays on this device)
          </label>
          <button className={primary} onClick={begin}>
            Start
          </button>
          <button className={btn} onClick={next}>
            Another prompt
          </button>
        </div>
      )}

      {(phase === "prep" || phase === "speak") && (
        <div className="mt-3">
          <div className="flex items-baseline gap-3">
            <span className={`text-4xl font-semibold tabular-nums ${phase === "speak" ? "text-accent" : "text-muted"}`}>{left}s</span>
            <span className="text-sm">{phase === "prep" ? "Prepare: decide your point and your reason. No full sentences." : "Speak. Pause silently instead of saying “umm”."}</span>
          </div>
          {phase === "speak" && (
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <button className={btn} onClick={() => setFillers((x) => x + 1)}>
                Filler (umm, like, you know): {fillers}
              </button>
              <button className={btn} onClick={() => setPauses((x) => x + 1)}>
                Lost the thread: {pauses}
              </button>
              <button className={primary} onClick={stopSpeaking}>
                Finish
              </button>
            </div>
          )}
        </div>
      )}

      {phase === "done" && (
        <div className="mt-3 space-y-3 text-sm">
          {url && <audio controls src={url} className="w-full" />}
          <div>
            Fillers counted: <b>{fillers}</b> · times you lost the thread: <b>{pauses}</b>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            How clear was it?
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} className={`${btn} ${rating === n ? "bg-accent text-white" : ""}`} onClick={() => setRating(n)}>
                {n}
              </button>
            ))}
          </div>
          {rating != null && (
            <Note>
              {rating <= 2
                ? "Do the same prompt again now, same frame. The second attempt is where fluency is built."
                : rating === 3
                  ? "Good. Repeat once with a shorter preparation time, then move on."
                  : "Strong. Next prompt, and cut the preparation time by 5 seconds."}
            </Note>
          )}
          <div className="flex gap-2">
            <button className={primary} onClick={begin}>
              Same prompt again
            </button>
            <button className={btn} onClick={next}>
              Next prompt
            </button>
          </div>
        </div>
      )}
      {micError && <p className="mt-2 text-sm text-muted">{micError}</p>}
    </Card>
  );
}
