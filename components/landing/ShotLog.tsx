"use client";

import { useState } from "react";
import { freeWeek } from "@/data/freeWeek";
import Logo from "@/components/ui/Logo";

const log = freeWeek.question.log;

/**
 * הדגמה של רישום הזריקות מתוך אפליקציית BALLERZ.
 * מתחילה מאפס, בלי נתונים מומצאים. המספר היחיד על המסך הוא מה שהמבקר הקיש.
 */
export default function ShotLog() {
  const [shots, setShots] = useState(0);
  const pct = Math.min(100, (shots / log.goal) * 100);
  const line =
    shots === 0 ? log.empty : shots >= log.goal ? log.done : log.left(log.goal - shots);

  return (
    <figure className="mx-auto w-full max-w-[23rem]">
      <div className="rounded-[2.4rem] border border-bone/15 bg-ink p-3 shadow-[0_30px_60px_-20px_rgba(17,17,17,0.6)]">
        <div className="rounded-[1.8rem] bg-ink-2 px-5 pb-7 pt-6 text-bone">
          <div className="flex items-center justify-between">
            <Logo className="h-[1.05rem]" />
            <span className="text-sm text-bone/70">השבוע שלי</span>
          </div>

          <div className="mt-7 flex items-end justify-between gap-3">
            <span className="pb-2 text-base text-bone/80">זריקות</span>
            <span dir="ltr" className="display text-[4.6rem] tabular-nums" aria-live="polite">
              {shots.toLocaleString("en-US")}
            </span>
          </div>

          <div
            className="mt-3 h-3 w-full bg-bone/15"
            role="img"
            aria-label={`${shots} מתוך ${log.goal} זריקות`}
          >
            <div
              className="h-full bg-bone transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ width: `${pct}%`, background: shots >= log.goal ? "var(--color-flare)" : undefined }}
            />
          </div>
          <p className="mt-2 flex justify-between text-sm text-bone/70">
            <span>יעד {log.goal}</span>
            {shots > 0 && (
              <button
                type="button"
                onClick={() => setShots(0)}
                className="-my-3 min-h-11 px-1 underline underline-offset-4 hover:text-bone"
              >
                איפוס
              </button>
            )}
          </p>

          <p className="mt-6 min-h-[3rem] text-base leading-normal text-bone">{line}</p>

          <div className="mt-3 grid grid-cols-3 gap-2" dir="ltr">
            {log.steps.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setShots((s) => Math.min(9950, s + n))}
                aria-label={`להוסיף ${n} זריקות`}
                className="h-14 cursor-pointer border border-bone/35 text-lg font-bold transition-colors hover:border-bone hover:bg-bone hover:text-ink active:bg-bone active:text-ink"
              >
                +{n}
              </button>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-bone/85">{log.caption}</figcaption>
    </figure>
  );
}
