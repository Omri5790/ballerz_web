"use client";

import { useEffect, useRef, useState } from "react";
import { freeWeek } from "@/data/freeWeek";
import { cn } from "@/lib/cn";

/** שלושה קטעים שקטים בלופ. נטענים רק כשמתקרבים אליהם, ולחיצה עוצרת. */
export default function DrillClips({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "-mx-5 mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scroll-padding-inline:1.25rem] [scrollbar-width:none]",
        "md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0",
        className,
      )}
    >
      {freeWeek.drills.clips.map((c) => (
        <li key={c.id} className="w-[78vw] max-w-[24rem] shrink-0 snap-start md:w-auto md:max-w-none">
          <Clip id={c.id} alt={c.alt} label={c.label} />
        </li>
      ))}
    </ul>
  );
}

export function Clip({ id, alt, label }: { id: string; alt: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${alt}. ${playing ? "לעצור" : "להפעיל"}`}
      className="group block w-full cursor-pointer text-start"
    >
      <span className="relative block aspect-video overflow-hidden bg-ink-3">
        <video
          ref={ref}
          src={`/media/drills/${id}.mp4`}
          poster={`/media/drills/${id}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {!playing && (
          <span className="absolute bottom-0 left-0 flex h-12 w-12 items-center justify-center bg-ink">
            <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 fill-bone">
              <path d="M3 1l12 7-12 7z" />
            </svg>
          </span>
        )}
      </span>
      <span className="mt-3 block text-[1.15rem] font-bold">{label}</span>
    </button>
  );
}
