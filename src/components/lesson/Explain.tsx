"use client";

import { useState } from "react";
import { Markdown } from "@/components/Markdown";
import { btn, Pill } from "@/components/ui";

/**
 * Self-explanation pause (Chi; Bisra et al. 2018, g ≈ 0.55): write the why in your own words first,
 * then compare with a model explanation. Nothing is graded; the act of generating is the point.
 */
export function Explain({ id, prompt, answer }: { id: string; prompt: string; answer: string }) {
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  return (
    <div className="my-5 rounded-xl border border-info/40 bg-info-soft/20 p-4" data-explain={id}>
      <div className="flex items-center gap-2">
        <Pill tone="info">Pause and explain</Pill>
        <span className="text-sm text-muted">Write it in your own words before you read on.</span>
      </div>
      <Markdown className="prose-lesson prose-compact mt-2 font-medium">{prompt}</Markdown>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        dir="auto"
        className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-accent"
        placeholder="Two or three sentences. Rough is fine: the effort of putting it into words is what makes it stick."
      />
      {!shown ? (
        <button className={`${btn.ghost} mt-2`} onClick={() => setShown(true)}>
          {text.trim().length >= 15 ? "Compare with an explanation" : "Show an explanation (try writing first)"}
        </button>
      ) : (
        <div className="mt-3 rounded-lg bg-surface-2 p-3">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">One way to explain it</div>
          <Markdown className="prose-lesson prose-compact">{answer}</Markdown>
          <p className="mt-2 text-xs text-muted">Did yours capture the mechanism (the why), not just the label? If not, say it again out loud with the missing piece.</p>
        </div>
      )}
    </div>
  );
}
