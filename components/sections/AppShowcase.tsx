import Image from "next/image";
import Section from "@/components/ui/Section";
import { appScreens, appCopy } from "@/data/app";
import { delay } from "@/lib/cn";

/**
 * THE APP: ארבעה מסכים, השבוע של השחקן מההתחלה ועד המדידה.
 * נמצא בעמוד ההורים. במובייל המסכים נגללים לצד, כדי לא להאריך את הדף.
 */
export default function AppShowcase({ index, id = "app" }: { index?: string; id?: string }) {
  return (
    <Section id={id} index={index} label={appCopy.eyebrow} meta="PLAYER · COACH" tone="ink2" compact>
      <div className="grid gap-8 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-6">
          <p className="display t-h1" data-reveal>
            {appCopy.titleEn[0]}
            <br />
            <span className="text-flare">{appCopy.titleEn[1]}</span>
          </p>
          <h2 className="display-he t-h2-he mt-5 text-bone" data-reveal style={delay(100)}>
            {appCopy.titleHe}
          </h2>
        </div>
        <div className="md:col-span-6 md:pt-3" data-reveal style={delay(160)}>
          <p className="body-he lead text-bone/75">{appCopy.body}</p>
          <p className="body-he mt-5 border-s-2 border-flare ps-4 text-[0.95rem] text-bone/85">
            {appCopy.coachLine}
          </p>
        </div>
      </div>

      <ol className="rail -mx-5 mt-10 flex snap-x snap-mandatory gap-px overflow-x-auto bg-asphalt/30 sm:mx-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 md:mt-14">
        {appScreens.map((s, i) => (
          <li key={s.id} className="flex w-[78%] shrink-0 snap-start flex-col bg-ink-2 p-5 sm:w-auto md:p-6" data-reveal style={delay(90 * i)}>
            <div className="flex items-baseline gap-3">
              <span className="spec text-flare">{String(i + 1).padStart(2, "0")}</span>
              <span className="spec spec-sm text-asphalt-2">{s.en}</span>
            </div>
            <h3 className="display-he mt-3 text-[1.1rem] text-bone">{s.he}</h3>
            <p className="body-he mt-1.5 text-sm text-asphalt-2">{s.line}</p>

            {/* מסגרת טלפון פשוטה, בלי גרפיקה מיותרת */}
            <div className="mx-auto mt-6 w-full max-w-[260px] overflow-hidden rounded-[1.4rem] border border-asphalt/50 bg-ink p-1.5 sm:max-w-none">
              <div className="relative aspect-[375/600] overflow-hidden rounded-[1.05rem] bg-[#151515]">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                  className="object-contain object-top"
                />
              </div>
            </div>
          </li>
        ))}
      </ol>

      <p className="body-he mt-5 text-xs text-asphalt-2" data-reveal>
        {appCopy.note}
      </p>
    </Section>
  );
}
