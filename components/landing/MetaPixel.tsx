"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { site } from "@/data/site";
import "@/components/landing/tracking";

const KEY = "ballerz-pixel-consent";

function saved(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function load(id: string) {
  if (window.fbq) return;
  const queue: unknown[][] = [];
  const fbq = ((...args: unknown[]) => {
    const self = window.fbq as unknown as { callMethod?: (...a: unknown[]) => void };
    if (self.callMethod) self.callMethod(...args);
    else queue.push(args);
  }) as NonNullable<Window["fbq"]>;
  Object.assign(fbq, { queue, loaded: true, version: "2.0", push: fbq });
  window.fbq = fbq;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);

  // בלי איסוף אוטומטי של לחיצות ושדות מהדף
  fbq("set", "autoConfig", false, id);
  fbq("init", id);
  fbq("track", "PageView");
}

const subscribe = () => () => {};

/** מבקש אישור, ורק אחרי ״מאשר/ת״ טוען את הפיקסל. בלי Pixel ID לא מוצג ולא נטען כלום. */
export default function MetaPixel() {
  const id = site.tracking.metaPixelId;
  const stored = useSyncExternalStore(subscribe, saved, () => "pending");
  const [choice, setChoice] = useState<string | null>(null);
  const answer = choice ?? stored;

  if (!id || answer === "pending" || answer === "no") return null;
  if (answer === "yes") return <Load id={id} />;

  const pick = (v: "yes" | "no") => {
    try {
      window.localStorage.setItem(KEY, v);
    } catch {}
    setChoice(v);
  };

  return (
    <div
      role="region"
      aria-label="אישור מדידה"
      className="fixed inset-x-3 bottom-3 z-[60] bg-ink p-4 text-base leading-snug text-bone sm:start-3 sm:end-auto sm:max-w-[24rem]"
    >
      <p>אפשר למדוד את הביקור שלך עם פיקסל של מטא? זה עוזר לנו לדעת אילו מודעות עובדות.</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {(["yes", "no"] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => pick(v)}
            className="min-h-11 cursor-pointer border border-bone/60 font-medium hover:bg-bone hover:text-ink"
          >
            {v === "yes" ? "אפשר" : "לא תודה"}
          </button>
        ))}
      </div>
    </div>
  );
}

function Load({ id }: { id: string }) {
  useEffect(() => load(id), [id]);
  return null;
}
