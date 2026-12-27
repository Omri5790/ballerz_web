import Link from "next/link";
import Image from "next/image";
import Section from "@/components/ui/Section";
import { clubWeek } from "@/data/trial";
import { appScreens, appCopy } from "@/data/app";
import { cta } from "@/data/site";
import { delay } from "@/lib/cn";

const screens = appScreens.filter((s) => s.id === "week" || s.id === "tests");

/** מה מקבלים מי שממשיך: שלוש שורות ושני מסכים. הפירוט ב-/parents */
export default function ClubWeek() {
  return (
    <Section tone="ink2" compact>
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <div>
          <h2 className="display-he t-h1-he text-bone" data-reveal>
            {clubWeek.title}
          </h2>
          <ul className="mt-7">
            {clubWeek.items.map((it, i) => (
              <li key={it.he} className="border-t border-asphalt/40 py-5" data-reveal style={delay(80 * i)}>
                <h3 className="display-he text-[1.2rem] text-bone md:text-[1.35rem]">{it.he}</h3>
                <p className="body-he mt-1.5 text-[1rem] text-bone/70">{it.line}</p>
              </li>
            ))}
          </ul>
          <Link href={cta.program.href} className="link-flare mt-3 inline-block text-[0.95rem] text-bone">
            {clubWeek.more}
          </Link>
        </div>

        <div data-reveal style={delay(140)}>
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {screens.map((s) => (
              <div
                key={s.id}
                className="overflow-hidden rounded-[1.2rem] border border-asphalt/50 bg-ink p-1 md:rounded-[1.6rem] md:p-1.5"
              >
                <div className="relative aspect-[375/600] overflow-hidden rounded-[0.95rem] bg-[#151515] md:rounded-[1.25rem]">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 46vw, 22vw"
                    className="object-contain object-top"
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="body-he mt-3 text-xs text-asphalt-2">{appCopy.note}</p>
        </div>
      </div>
    </Section>
  );
}
