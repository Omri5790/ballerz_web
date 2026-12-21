import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { letter, letterCta } from "@/data/freeWeekLetter";
import { freeWeek } from "@/data/freeWeek";
import { centers } from "@/data/centers";
import { testimonials } from "@/data/testimonials";
import { site, whatsappLink } from "@/data/site";
import { cn } from "@/lib/cn";
import Logo from "@/components/ui/Logo";
import CtaLink from "@/components/landing/CtaLink";
import DrillClips from "@/components/landing/DrillClips";
import FreeWeekForm from "@/components/landing/FreeWeekForm";
import MetaPixel from "@/components/landing/MetaPixel";
import FreeWeekDeadline from "@/components/landing/FreeWeekDeadline";
import StickyCta from "@/components/landing/StickyCta";

/** גרסת מבחן: לא נכנסת לגוגל, כדי לא להתחרות בגרסה הראשית */
export const metadata: Metadata = {
  title: "שבוע חינם: מכתב להורים",
  description: letter.hero.lead,
  alternates: { canonical: "/free-week" },
  robots: { index: false, follow: true },
  openGraph: {
    title: letter.hero.headline,
    description: letter.hero.lead,
    url: "/free-week-b",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BALLERZ" }],
  },
};

const col = "mx-auto w-full max-w-[42rem] px-5";
const wide = "mx-auto w-full max-w-[1180px] px-5 md:px-10";
const hook = "display-he text-[1.9rem] sm:text-[2.4rem]";

const byId = (id: string) => testimonials.find((t) => t.id === id && t.published);

export default function FreeWeekLetterPage() {
  const { hero, opening, options, punch, omri, offer, clips, promise, proof, faq, final } = letter;
  const omriProof = byId(omri.proof);
  const quotes = proof.ids.map(byId).filter((t) => t !== undefined);
  const ask = whatsappLink("היי עמרי, יש לי שאלה על השבוע החינמי של BALLERZ");

  return (
    <div className="bg-bone text-[1.125rem] leading-[1.7] text-ink">
      {/* ================= פתיחה ================= */}
      <section className="lg:grid lg:min-h-[44rem] lg:grid-cols-[1.08fr_1fr]">
        <div className="relative h-[43svh] max-h-[24rem] min-h-[16rem] overflow-hidden bg-ink text-bone lg:order-last lg:h-auto lg:max-h-none">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[50%_10%] brightness-[0.62] sm:object-[50%_6%] lg:object-[50%_10%] lg:brightness-[0.72]"
          />
          <div className="absolute inset-x-0 top-0 flex h-16 items-center justify-between px-5 lg:hidden">
            <Home />
            <Ask href={ask} />
          </div>
          <p className="absolute inset-x-5 bottom-3 lg:inset-x-auto lg:bottom-14 lg:start-10">
            <span className="block text-[1.15rem] font-medium lg:text-[1.6rem]">{hero.question}</span>
            <span className="display-he block text-[clamp(5rem,25vw,7rem)] leading-[0.95] lg:text-[10rem]">
              {hero.answer}
            </span>
          </p>
        </div>

        <div className="flex flex-col px-5 pb-10 pt-6 md:px-10 lg:pb-14 lg:pe-16 lg:ps-[max(2.5rem,calc((100vw-1180px)/2+2.5rem))] lg:pt-0">
          <div className="hidden h-20 items-center justify-between lg:flex">
            <Home />
            <Ask href={ask} />
          </div>
          <div className="my-auto">
            <h1 className="display-he text-[clamp(2rem,9.2vw,2.9rem)] leading-[1.04] lg:text-[3.9rem]">
              {hero.headline}
            </h1>
            <p className="mt-4 max-w-[32rem] text-[1.1rem] leading-[1.55] lg:mt-6 lg:text-[1.25rem]">
              {hero.lead}
            </p>
            <p className="mt-4 text-base leading-normal text-ink/75">
              {hero.fit}. {centers.map((c) => c.city).join(" ו")}.
            </p>
            <FreeWeekDeadline compact tone="light" className="mt-5 max-w-[32rem]" />
            <div className="-mx-5 mt-6 max-w-[34rem] md:mx-0">
              <FreeWeekForm id="start" title={final.formTitle} cta={letterCta} />
            </div>
          </div>
        </div>
      </section>

      {/* ================= המכתב ================= */}
      <section data-sticky-after className="border-t-2 border-ink">
        <div className={cn(col, "pb-4 pt-14 lg:pt-24")}>
          <h2 className={hook}>{opening.title}</h2>
          <Letter lines={opening.body} />
        </div>
        <div className={cn(col, "pb-16 pt-12 lg:pb-24")}>
          <h2 className={hook}>{options.title}</h2>
          <ol className="mt-7">
            {options.items.map((o) => (
              <li key={o.try} className="border-t-2 border-ink py-5">
                <h3 className="text-[1.35rem] font-bold leading-snug">{o.try}</h3>
                <p className="mt-1.5">{o.result}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink text-bone">
        <p
          className={cn(
            wide,
            "display-he py-16 text-[clamp(2.4rem,10.4vw,3.4rem)] leading-[1.06] lg:py-28 lg:text-center lg:text-[5.6rem]",
          )}
        >
          <span className="block">{punch.line1}</span>
          <span className="block">{punch.line2}</span>
        </p>
      </section>

      {/* ================= עמרי ================= */}
      <section>
        <div className={cn(wide, "grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[1fr_24rem] lg:items-start lg:py-24")}>
          <div>
            <h2 className={hook}>{omri.title}</h2>
            <Letter lines={omri.body} />
            {omriProof && (
              <figure className="mt-9 border-t-2 border-ink pt-6">
                <blockquote className="max-w-[40rem] text-[1.2rem] font-medium leading-[1.6]">
                  {omriProof.quote}
                </blockquote>
                <Person name={omriProof.name} role={omriProof.role} />
              </figure>
            )}
          </div>
          <div className="relative order-first aspect-[5/4] w-full overflow-hidden lg:order-none lg:aspect-[4/5]">
            <Image
              src={omri.image}
              alt={omri.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover object-[60%_18%]"
            />
          </div>
        </div>
      </section>

      {/* ================= ההצעה ================= */}
      <section className="bg-asphalt text-bone">
        <div className={cn(wide, "grid items-center gap-x-16 gap-y-9 py-16 lg:grid-cols-[1fr_30rem] lg:py-24")}>
          <div>
            <h2 className="display-he text-[clamp(3rem,14vw,4.4rem)] lg:text-[6.2rem]">{offer.title}</h2>
            <p className="mt-4 text-[1.15rem] lg:text-[1.3rem]">{offer.sub}</p>
            <div className="mt-8 hidden lg:block">
              <CtaLink>{letterCta}</CtaLink>
            </div>
          </div>

          <div className="receipt bg-white px-6 pb-12 pt-9 text-ink sm:px-9">
            <Logo className="h-6" />
            <dl className="mt-6">
              {offer.items.map((it) => (
                <div
                  key={it.name}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 border-t border-dashed border-ink/45 py-3.5"
                >
                  <dt>
                    <span className="block text-[1.15rem] font-bold leading-snug">{it.name}</span>
                    <span className="mt-0.5 block text-base leading-snug text-ink/75">{it.detail}</span>
                    {"usual" in it && <span className="mt-1 block text-[0.9rem] leading-snug text-ink/55">{it.usual}</span>}
                  </dt>
                  <dd className="text-[1.15rem] font-bold leading-snug">{it.price}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between border-t-2 border-ink pt-4">
                <dt className="text-[1.35rem] font-bold">{offer.total.label}</dt>
                <dd className="display-he text-[3rem]">{offer.total.value}</dd>
              </div>
            </dl>
          </div>

          <CtaLink className="w-full lg:hidden">{letterCta}</CtaLink>
        </div>
      </section>

      {/* ================= האימונים המוקלטים ================= */}
      <section>
        <div className={cn(wide, "py-14 lg:py-20")}>
          <h2 className={hook}>{clips.title}</h2>
          <p className="mt-3 max-w-[38rem]">{clips.body}</p>
          <DrillClips />
        </div>
      </section>

      {/* ================= מה לא מבטיחים ================= */}
      <section className="border-t-2 border-ink">
        <div className={cn(col, "py-14 lg:py-20")}>
          <h2 className={hook}>{promise.title}</h2>
          <Letter lines={promise.body} />
          <p className="display-he mt-7 text-[2rem]">{promise.sign}</p>
        </div>
      </section>

      {/* ================= הודעות מהורים ================= */}
      <section className="bg-ink text-bone">
        <div className={cn(wide, "py-16 lg:py-24")}>
          <h2 className={cn(hook, "max-w-[34rem]")}>{proof.title}</h2>
          <div className="mt-9 grid gap-x-14 gap-y-9 lg:mt-12 lg:grid-cols-3">
            {quotes.map((t) => (
              <figure key={t.id} className="border-t-2 border-bone pt-5">
                <blockquote className="text-[1.2rem] leading-[1.6]">{t.quote}</blockquote>
                <Person name={t.name} role={t.role} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= שאלות ================= */}
      <section>
        <div className={cn(col, "py-14 lg:py-20")}>
          <h2 className={hook}>{faq.title}</h2>
          {faq.pick.map((i) => {
            const f = freeWeek.faq.items[i];
            return (
              <div key={f.q} className="mt-7">
                <h3 className="text-[1.3rem] font-bold leading-snug">{f.q}</h3>
                <p className="mt-1.5">{f.a}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= טופס ================= */}
      <section className="bg-asphalt text-bone">
        <div className={cn(wide, "grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[1fr_27rem] lg:items-center lg:py-24")}>
          <div>
            <h2 className="display-he text-[clamp(2.6rem,12vw,3.6rem)] lg:text-[5rem]">{final.title}</h2>
            <ol className="mt-6 max-w-[30rem]">
              {final.steps.map((s, i) => (
                <li key={s} className="flex gap-4 py-1.5 text-[1.15rem]">
                  <span className="w-4 shrink-0 font-bold tabular-nums">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <FreeWeekDeadline className="mt-6 max-w-[30rem]" />
            <p className="mt-8 hidden max-w-[30rem] border-t border-bone/50 pt-6 lg:block">{final.ps}</p>
          </div>
          <div className="-mx-5 md:mx-0">
            <FreeWeekForm id="start-2" title={final.formTitle} cta={letterCta} />
          </div>
          <p className="max-w-[30rem] lg:hidden">{final.ps}</p>
        </div>
      </section>

      <footer className="bg-ink text-[0.95rem] text-bone/75">
        <div className={cn(wide, "flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6")}>
          <Logo className="h-4 text-bone" />
          <nav className="flex flex-wrap gap-x-6" aria-label="קישורים">
            <Link href="/privacy" className="flex min-h-11 items-center hover:text-bone">
              מדיניות פרטיות
            </Link>
            <Link href="/" className="flex min-h-11 items-center hover:text-bone">
              לאתר המלא
            </Link>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="flex min-h-11 items-center hover:text-bone"
            >
              אינסטגרם
            </a>
          </nav>
        </div>
      </footer>

      <StickyCta label={letterCta} />
      <MetaPixel />
    </div>
  );
}

function Home() {
  return (
    <Link href="/" aria-label="BALLERZ, לאתר המלא">
      <Logo className="h-5 lg:h-6" />
    </Link>
  );
}

function Ask({ href }: { href: string | null }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="flex min-h-11 items-center text-[0.95rem] underline decoration-current/40 underline-offset-4 hover:decoration-flare"
    >
      יש לי שאלה
    </a>
  );
}

function Letter({ lines }: { lines: readonly string[] }) {
  return (
    <div className="mt-5 max-w-[40rem] space-y-5 text-[1.2rem] leading-[1.75]">
      {lines.map((l) => (
        <p key={l}>
          {l.split("==").map((part, i) =>
            i % 2 ? (
              <mark key={i} className="marker">
                {part}
              </mark>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </div>
  );
}

function Person({ name, role }: { name: string; role: string }) {
  return (
    <figcaption className="mt-4 text-base">
      <span className="font-bold">{name}</span>, {role}
    </figcaption>
  );
}
