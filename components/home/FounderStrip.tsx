import Link from "next/link";
import Section from "@/components/ui/Section";
import MediaSlot from "@/components/ui/MediaSlot";
import { founder } from "@/data/founder";
import { delay } from "@/lib/cn";

/**
 * THE COACH: מי עומד מאחורי השיטה.
 * במועדון מקומי ההורה קונה קודם כל את המאמן. הקרדיטים כבר בפס הסמכות, והסיפור המלא ב-/about.
 */
export default function FounderStrip({ index }: { index?: string }) {
  return (
    <Section id="founder" index={index} label={index && "THE COACH"} tone="ink" compact>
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
            <p className="display-he text-[1.5rem] text-flare md:text-[1.9rem]">{founder.nameHe}</p>
            <span className="body-he text-[0.95rem] text-bone/70">{founder.roleHe}</span>
          </div>

          <h2 className="display-he t-h1-he mt-4 max-w-2xl text-bone">{founder.headline}</h2>

          <div className="body-he mt-6 max-w-2xl space-y-4 text-[1.02rem] text-bone/80">
            {founder.story.slice(0, 2).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <Link href="/about" className="link-flare mt-8 inline-block text-sm text-bone">
            עוד על עמרי ועל BALLERZ
          </Link>
        </div>
      </div>
    </Section>
  );
}
