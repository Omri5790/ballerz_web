import { weekValue } from "@/data/freeWeek";
import { cn } from "@/lib/cn";

/** מה מקבלים בשבוע, מול המחירון האמיתי. בלי "שווי" מומצא. */
export default function WeekValue({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <div className={cn("border p-5 sm:p-6", light ? "border-ink/20 text-ink" : "border-bone/20 text-bone", className)}>
      <p className="text-[1.05rem] font-bold">{weekValue.title}</p>
      <ul className="mt-3">
        {weekValue.items.map((i) => (
          <li
            key={i.what}
            className={cn(
              "flex flex-col gap-0.5 border-b py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6",
              light ? "border-ink/15" : "border-bone/15",
            )}
          >
            <span>{i.what}</span>
            <span className={cn("text-[0.92rem] sm:text-end", light ? "text-ink/60" : "text-bone/60")}>{i.price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[1.4rem] font-bold text-flare">{weekValue.total}</p>
      <p className={cn("text-[0.92rem]", light ? "text-ink/70" : "text-bone/70")}>{weekValue.totalNote}</p>
    </div>
  );
}
