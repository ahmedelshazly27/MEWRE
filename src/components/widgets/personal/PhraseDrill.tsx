"use client";

import { useMemo, useState } from "react";
import { Card, type WidgetProps } from "../ui";

type Pair = { say: string; reply: string; note?: string };

const DEFAULT_PAIRS: Pair[] = [
  { say: "يعطيك العافية", reply: "الله يعافيك", note: "Said to someone working or who just did something for you." },
  { say: "مشكور", reply: "العفو / ما سويت شي", note: "Reply to thanks." },
  { say: "تسلم", reply: "الله يسلمك", note: "Thanks or praise for something you did." },
  { say: "حياك الله", reply: "الله يحييك", note: "Welcome on arrival." },
  { say: "مبروك", reply: "الله يبارك فيك", note: "Congratulations; add عقبالك to wish the same for them." },
  { say: "عظم الله أجركم", reply: "أجرنا وأجركم", note: "Condolence; a common reply. Also شكر الله سعيك." },
];

function pairsProp(v: unknown): Pair[] | null {
  if (!Array.isArray(v) || !v.length) return null;
  const ok = v.every((x) => x && typeof x === "object" && typeof (x as Pair).say === "string" && typeof (x as Pair).reply === "string");
  return ok ? (v as Pair[]) : null;
}

/** Call-and-response drill: see what is said, answer out loud, reveal the reply, mark yourself. */
export default function PhraseDrill({ props }: WidgetProps) {
  const pairs = useMemo(() => pairsProp(props?.pairs) ?? DEFAULT_PAIRS, [props]);
  const title = typeof props?.title === "string" ? props.title : "Reply drill";
  const [order, setOrder] = useState(() => pairs.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const [right, setRight] = useState(0);
  const [again, setAgain] = useState<number[]>([]);
  const done = pos >= order.length;
  const p = pairs[order[pos] ?? 0];

  const mark = (ok: boolean) => {
    if (ok) setRight((x) => x + 1);
    else setAgain((a) => [...a, order[pos]]);
    setShown(false);
    setPos((x) => x + 1);
  };
  const restart = (idx: number[]) => {
    const shuffled = [...idx].sort(() => Math.random() - 0.5);
    setOrder(shuffled);
    setPos(0);
    setRight(0);
    setAgain([]);
    setShown(false);
  };

  const btn = "rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-surface-2";
  return (
    <Card title={title} subtitle="Someone says this to you. Say your reply out loud first, then reveal it.">
      {!done ? (
        <div>
          <div className="text-xs text-muted">
            {pos + 1} / {order.length}
          </div>
          <div dir="rtl" lang="ar" className="my-3 rounded-lg bg-surface-2 p-4 text-center text-2xl font-semibold">
            {p.say}
          </div>
          {shown ? (
            <>
              <div dir="rtl" lang="ar" className="rounded-lg border border-accent p-3 text-center text-xl text-accent">
                {p.reply}
              </div>
              {p.note && <p className="mt-2 text-sm text-muted">{p.note}</p>}
              <div className="mt-3 flex justify-center gap-2">
                <button className={btn} onClick={() => mark(true)}>
                  I had it
                </button>
                <button className={btn} onClick={() => mark(false)}>
                  Not yet
                </button>
              </div>
            </>
          ) : (
            <div className="flex justify-center">
              <button className="rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-white" onClick={() => setShown(true)}>
                Show the reply
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 text-sm">
          <p>
            You had <b>{right}</b> of {order.length}.
          </p>
          <div className="flex gap-2">
            {again.length > 0 && (
              <button className={btn} onClick={() => restart(again)}>
                Drill the {again.length} I missed
              </button>
            )}
            <button className={btn} onClick={() => restart(pairs.map((_, i) => i))}>
              Start again (shuffled)
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}
