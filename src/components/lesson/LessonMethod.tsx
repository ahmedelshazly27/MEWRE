"use client";

import { useState } from "react";
import { Markdown } from "@/components/Markdown";
import { btn, Pill } from "@/components/ui";
import { useJournal } from "@/lib/usePlan";
import { getStore } from "@/lib/store/store";
import { journalKey, type JournalDay } from "@/lib/method";
import { localDay } from "@/lib/store/derive";

/**
 * Free recall at the end of a lesson (testing effect): write the main points without scrolling up,
 * then compare with the takeaway and objectives. Saved to today's journal.
 */
export function LessonRecall({ lessonId, takeaway, objectives }: { lessonId: string; takeaway?: string; objectives: string[] }) {
  const journal = useJournal();
  const [text, setText] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const savedText = journal?.entry.lessonRecall?.[lessonId] ?? "";
  const value = text ?? savedText;
  const reveal = async () => {
    setShown(true);
    if (journal && value.trim()) await journal.save({ lessonRecall: { ...(journal.entry.lessonRecall ?? {}), [lessonId]: value } });
  };
  return (
    <section className="mb-10 rounded-xl border border-accent/40 bg-accent-soft/20 p-4">
      <div className="flex items-center gap-2">
        <Pill tone="accent">Free recall</Pill>
        <span className="text-sm text-muted">Before the quiz: do not scroll up.</span>
      </div>
      <p className="mt-2 font-medium">Write the main points of this lesson from memory. Ideas, why they hold, one example.</p>
      <textarea
        value={value}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        dir="auto"
        className="mt-2 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-accent"
        placeholder="Struggling to remember is the point: the effort of pulling it out is what stores it."
      />
      {!shown ? (
        <button className={`${btn.ghost} mt-2`} onClick={reveal}>
          {value.trim().length >= 20 ? "Compare with the lesson" : "Show the main points (try first)"}
        </button>
      ) : (
        <div className="mt-3 rounded-lg bg-surface p-3 text-sm">
          {takeaway && <Markdown className="prose-compact font-medium [&_p]:my-0">{takeaway}</Markdown>}
          <ul className="mt-1 list-disc ps-5">
            {objectives.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">Missed something? Look at that part again now, then take the quiz.</p>
        </div>
      )}
    </section>
  );
}

/** "Use it this week": the lesson's application task, logged when done (counted in the weekly review). */
export function LessonApply({ lessonId, apply }: { lessonId: string; apply: string }) {
  const journal = useJournal();
  const [note, setNote] = useState("");
  const logged = !!journal && getStore().docsWithPrefix("journal:").some((d) => (d.value as JournalDay).applied?.some((a) => a.lessonId === lessonId));
  return (
    <section className="mb-10 rounded-xl border border-sun/40 bg-sun-soft/20 p-4">
      <div className="flex items-center gap-2">
        <Pill tone="sun">Use it this week</Pill>
        <span className="text-sm text-muted">An idea you use is an idea you keep.</span>
      </div>
      <Markdown className="prose-lesson prose-compact mt-2">{apply}</Markdown>
      {logged ? (
        <p className="mt-2 text-sm text-ok">Logged. It counts in your weekly review.</p>
      ) : (
        <div className="mt-2 flex gap-2">
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-border bg-bg px-3 py-1.5 text-sm outline-none focus:border-accent"
            placeholder="When you have done it: what happened? (one line)"
          />
          <button
            className={btn.small}
            disabled={!journal}
            onClick={() => journal?.save({ applied: [...(getStore().doc<JournalDay>(journalKey(localDay()))?.applied ?? []), { lessonId, note, at: Date.now() }] })}
          >
            I used it
          </button>
        </div>
      )}
      <p className="mt-2 text-xs text-muted">The Today page reminds you about it for two weeks.</p>
    </section>
  );
}
