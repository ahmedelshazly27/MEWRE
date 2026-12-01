import { Markdown } from "@/components/Markdown";

function yearLabel(y: number): string {
  if (y < 0) return `${Math.abs(y).toLocaleString("en-GB")} BCE`;
  if (y < 1000) return `${y} CE`;
  return String(y);
}

/** Vertical timeline, oldest first: anchors dates in sequence, which matters more for history than exact years. */
export function Timeline({ title, events, caption }: { title?: string; events: { year: number; label: string; detail?: string }[]; caption?: string }) {
  return (
    <figure className="not-prose my-6 rounded-xl border border-border bg-surface p-4">
      {title && <div className="mb-3 font-semibold">{title}</div>}
      <ol className="relative ms-2 border-s-2 border-accent/40">
        {events.map((e, i) => (
          <li key={i} className="mb-4 ms-4 last:mb-0">
            <span className="absolute -start-[7px] mt-1.5 h-3 w-3 translate-x-[1px] rounded-full border-2 border-surface bg-accent" aria-hidden />
            <div className="text-xs font-semibold tabular-nums text-accent">{yearLabel(e.year)}</div>
            <div className="font-medium">{e.label}</div>
            {e.detail && <Markdown className="prose-compact text-sm text-muted [&_p]:my-0.5">{e.detail}</Markdown>}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
