"use client";

import { useEffect, useState } from "react";
import { urgency } from "@/data/freeWeek";
import { cn } from "@/lib/cn";

/**
 * כמה זמן נשאר עד סגירת ההרשמה לשבוע הקרוב (חמישי 20:00, שעון ישראל).
 * מועד אמיתי וקבוע שחוזר כל שבוע, ולא מתאפס לכל מבקר.
 * לפני שהקוד בדפדפן רץ מוצג המועד עצמו, כדי שלא יהיה פער בין השרת לדפדפן.
 */
function msUntilClose(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jerusalem",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const secOfDay = Number(get("hour")) * 3600 + Number(get("minute")) * 60 + Number(get("second"));
  const closeSec = urgency.closeHour * 3600;
  let days = (urgency.closeWeekday - day + 7) % 7;
  if (days === 0 && secOfDay >= closeSec) days = 7;
  return (days * 86400 + closeSec - secOfDay) * 1000;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function FreeWeekDeadline({
  tone = "dark",
  compact = false,
  className,
}: {
  tone?: "dark" | "light";
  /** שורה אחת, בלי ההסבר. לראש הדף, כדי שהטופס יופיע מיד אחריו */
  compact?: boolean;
  className?: string;
}) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(msUntilClose(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const s = left === null ? null : Math.max(0, Math.floor(left / 1000));
  const units =
    s === null
      ? null
      : [
          { v: Math.floor(s / 86400), l: "ימים" },
          { v: Math.floor((s % 86400) / 3600), l: "שעות" },
          { v: Math.floor((s % 3600) / 60), l: "דקות" },
          { v: s % 60, l: "שניות" },
        ];

  const light = tone === "light";

  if (compact) {
    const days = s === null ? 0 : Math.floor(s / 86400);
    const clock =
      s === null ? null : `${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
    return (
      <p
        className={cn(
          "flex flex-wrap items-baseline gap-x-3 gap-y-1 border-s-4 border-flare py-2 ps-3 text-[0.98rem] font-bold",
          light ? "text-ink" : "text-bone",
          className,
        )}
        role="timer"
        aria-live="off"
      >
        <span>{urgency.labelShort}</span>
        {clock === null ? (
          <span className="text-flare">{urgency.closesAt}</span>
        ) : (
          <span className="text-[1.25rem] text-flare">
            {days > 0 && <span className="tabular-nums">{days} ימים ו־</span>}
            <span className="tabular-nums" dir="ltr">
              {clock}
            </span>
          </span>
        )}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "border-s-4 border-flare p-4 sm:p-5",
        light ? "bg-ink/[0.06] text-ink" : "bg-bone/[0.06] text-bone",
        className,
      )}
      role="timer"
      aria-live="off"
    >
      <p className="text-[0.95rem] font-bold">
        {urgency.label}
        {units === null && <span className="font-normal"> · {urgency.closesAt}</span>}
      </p>

      {units && (
        <div className="mt-3 flex gap-2" dir="ltr">
          {units.map((u) => (
            <div
              key={u.l}
              className={cn("min-w-[3.6rem] px-2 py-2 text-center", light ? "bg-ink text-bone" : "bg-ink-2 text-bone")}
            >
              <span className="block text-[1.6rem] font-bold leading-none tabular-nums">{pad(u.v)}</span>
              <span className="mt-1 block text-[0.72rem] opacity-70" dir="rtl">
                {u.l}
              </span>
            </div>
          ))}
        </div>
      )}

      <p className={cn("mt-3 text-[0.92rem] leading-relaxed", light ? "text-ink/75" : "text-bone/75")}>
        {urgency.why}
      </p>
      <p className={cn("mt-2 text-[0.92rem] font-bold leading-relaxed", light ? "text-ink" : "text-bone")}>
        {urgency.approval}
      </p>
    </div>
  );
}
