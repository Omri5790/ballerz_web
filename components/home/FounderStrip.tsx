import Link from "next/link";
import Section from "@/components/ui/Section";
import MediaSlot from "@/components/ui/MediaSlot";
import { founder } from "@/data/founder";
import { delay } from "@/lib/cn";

/**
 * THE COACH: מי עומד מאחורי השיטה.
 * במועדון מקומי ההורה קונה קודם כל את המאמן, ולכן זה סקשן מלא עם תמונה גדולה.
 */
export default function FounderStrip({ index = "14" }: { index?: string }) {
  return (
    <Section id="founder" index={index} label="THE COACH" meta="BEHIND THE METHOD" tone="ink">
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5" data-reveal>
          <MediaSlot
            slot="FOUNDER PORTRAIT · B/W · ON COURT · 4:5"
            src={founder.portrait}
            alt={`${founder.nameHe} מדגים תרגיל באימון`}
            index="F1"
            ratio="4/5"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>

        <div className="md:col-span-7 md:pt-2" data-reveal style={delay(120)}>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <p className="display text-[2rem] leading-none text-bone md:text-[2.8rem]">
              {founder.nameEn}
            </p>
            <span className="spec text-flare">{founder.role}</span>
          </div>

          <h2 className="display-he t-h2-he mt-6 max-w-2xl text-bone">{founder.headline}</h2>

          <div className="body-he mt-6 max-w-2xl space-y-4 text-[1.02rem] text-bone/80">
            {founder.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-9 grid gap-px bg-asphalt/30 sm:grid-cols-2">
            {founder.credentials.map((c, i) => (
              <li key={c.en} className="bg-ink p-5" data-reveal style={delay(60 * i)}>
                <span className="spec spec-sm text-flare">{c.en}</span>
                <span className="body-he mt-2 block text-[0.95rem] text-bone">{c.he}</span>
              </li>
            ))}
          </ul>

          <Link href="/about" className="link-flare mt-8 inline-block text-sm text-bone">
            עוד על BALLERZ ועל השיטה
          </Link>
        </div>
      </div>
    </Section>
  );
}
