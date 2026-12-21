import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { freeWeek, freeWeekCta } from "@/data/freeWeek";
import { centers } from "@/data/centers";
import { testimonials } from "@/data/testimonials";
import { site, whatsappLink } from "@/data/site";
import { cn } from "@/lib/cn";
import Logo from "@/components/ui/Logo";
import { HalfCourt } from "@/components/ui/CourtArt";
import CtaLink from "@/components/landing/CtaLink";
import DrillClips from "@/components/landing/DrillClips";
import FreeWeekForm from "@/components/landing/FreeWeekForm";
import ShotLog from "@/components/landing/ShotLog";
import StickyCta from "@/components/landing/StickyCta";
import FreeWeekDeadline from "@/components/landing/FreeWeekDeadline";
import WeekValue from "@/components/landing/WeekValue";

export const metadata: Metadata = {
  title: freeWeek.meta.title,
  description: freeWeek.meta.description,
  alternates: { canonical: "/free-week" },
  openGraph: {
    title: `${freeWeek.hero.line1} ${freeWeek.hero.line2} | ${site.name}`,
    description: freeWeek.meta.description,
    url: "/free-week",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "BALLERZ" }],
  },
};

const wrap = "mx-auto w-full max-w-[1280px] px-5 md:px-10";
const h2 = "display-he text-[2.35rem] sm:text-[3rem] lg:text-[3.75rem]";
const WEEK = [1, 2, 3, 4, 5, 6, 7];

/** פרט שעוד לא מולא ב-data/centers.ts נראה כמו [TIME], ולא מוצג למבקר */
const isSet = (v: string) => v.trim() !== "" && !v.startsWith("[");

export default function FreeWeekPage() {
  const { hero, question, drills, week, omri, proof, fit, faq, final } = freeWeek;
  const first = testimonials.find((t) => t.id === freeWeek.firstProof && t.published);
  const quotes = proof.ids
    .map((id) => testimonials.find((t) => t.id === id && t.published))
    .filter((t) => t !== undefined);
  const [lead, ...rest] = quotes;
  const ask = whatsappLink("היי, יש לי שאלה על השבוע החינמי של BALLERZ");

  return (
    <div className="text-[1.0625rem] leading-relaxed">
      {/* ================= HERO + טופס ================= */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <HalfCourt className="pointer-events-none absolute -end-24 top-24 hidden h-[110%] w-auto text-asphalt/30 lg:block" />

        <header className={cn(wrap, "relative z-20 flex h-16 items-center justify-between lg:h-20")}>
          <Link href="/" aria-label="BALLERZ, לאתר המלא">
            <Logo className="h-5 lg:h-6" />
          </Link>
          {ask && (
            <a
              href={ask}
              target="_blank"
              rel="noreferrer noopener"
              className="flex min-h-11 items-center text-[0.95rem] underline decoration-bone/40 underline-offset-4 hover:decoration-flare"
            >
              יש לי שאלה
            </a>
          )}
        </header>

        <div
          className={cn(
            "relative mx-auto w-full max-w-[1280px] lg:grid lg:min-h-[44rem] lg:items-center lg:px-10 lg:pb-16",
            "lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]",
          )}
        >
          {/* הצילום: במובייל מעל הכותרת, בדסקטופ עמודה גבוהה מאחורי הטופס והכותרת */}
          <div className="relative -mt-16 h-[46svh] max-h-[27rem] min-h-[16rem] w-full lg:absolute lg:inset-y-0 lg:end-[21rem] lg:-mt-20 lg:h-auto lg:max-h-none lg:w-[25rem] xl:w-[31rem]">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover object-[50%_14%] brightness-[0.8] lg:brightness-[0.62]"
            />
            {/* הצללה לקריאות הכותרת וההדר מעל הצילום */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(17,17,17,0.6),transparent_22%,transparent_52%,#111_100%)] lg:bg-none"
            />
          </div>

          <div className="relative z-10 -mt-16 px-5 pb-9 md:px-10 lg:mt-0 lg:max-w-[40rem] lg:p-0">
            <h1 className="display-he text-[clamp(3.1rem,15.2vw,4.6rem)] leading-[0.95] lg:text-[clamp(4.5rem,7.1vw,6.4rem)]">
              <span className="block">{hero.line1}</span>
              <span className="block">{hero.line2}</span>
            </h1>
            <p className="mt-3 lg:mt-5">
              <span className="display inline-block text-[1.35rem] text-flare lg:text-[2rem]">
                {hero.en}
              </span>
            </p>
            <p className="mt-3 max-w-[34rem] text-[1.1rem] leading-[1.6] lg:max-w-[23rem] lg:text-[1.2rem]">
              {hero.lead} <strong className="font-bold">{hero.outcome}</strong>
            </p>
            <p className="mt-3 max-w-[34rem] text-base text-bone/75 lg:max-w-[23rem]">
              {hero.fit}. {centers.map((c) => c.city).join(" ו")}.
            </p>
            <FreeWeekDeadline className="mt-5 max-w-[34rem] lg:max-w-[23rem]" />
            <CtaLink className="mt-5 w-full sm:w-auto lg:hidden">{freeWeekCta}</CtaLink>
          </div>

          <div className="relative z-10">
            <FreeWeekForm id="start" />
          </div>
        </div>
      </section>

      {/* ================= הוכחה ראשונה, מיד אחרי הטופס ================= */}
      {first && (
        <section className="bg-ink-3 text-bone" aria-label="המלצה">
          <figure className={cn(wrap, "py-12 lg:py-16")}>
            <blockquote className="max-w-[60rem] text-[1.35rem] font-bold leading-[1.45] sm:text-[1.7rem] lg:text-[2.1rem] lg:leading-[1.35]">
              {first.quote}
            </blockquote>
            <Person name={first.name} role={first.role} />
          </figure>
        </section>
      )}

      {/* ================= השאלה + האפליקציה ================= */}
      <section className="bg-asphalt text-bone">
        <div className={cn(wrap, "grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24")}>
          <div>
            <h2 className="display-he text-[3.1rem] sm:text-[4.5rem] lg:text-[6rem]">
              {question.title}
            </h2>
            {question.body.map((p) => (
              <p key={p} className="mt-5 max-w-[33rem] text-[1.1rem] lg:text-[1.2rem]">
                {p}
              </p>
            ))}
          </div>
          <ShotLog />
        </div>
      </section>

      {/* ================= קטעים מהאימונים המוקלטים ================= */}
      <section className="bg-ink text-bone">
        <div className={cn(wrap, "py-12 lg:py-16")}>
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
            <h2 className="display-he text-[2rem] lg:text-[2.75rem]">{drills.title}</h2>
            <p className="mt-3 max-w-[34rem] lg:mt-0">{drills.body}</p>
          </div>
          <DrillClips />
        </div>
      </section>

      {/* ================= השבוע ================= */}
      <section className="bg-bone text-ink">
        <div className={cn(wrap, "py-16 lg:py-24")}>
          <h2 className={h2}>{week.title}</h2>

          <ol className="mt-10 lg:mt-14">
            {week.rows.map((r) => (
              <li
                key={r.id}
                className="grid gap-x-10 gap-y-4 border-t-2 border-ink py-7 lg:grid-cols-[19rem_minmax(0,1fr)_26rem] lg:items-center lg:py-9"
              >
                <h3 className="display-he text-[1.75rem] lg:text-[2rem]">{r.title}</h3>
                <p className="max-w-[34rem]">{r.body}</p>
                <div
                  className="grid grid-cols-7 gap-1"
                  role="img"
                  aria-label={
                    r.days.length === 7 ? "כל שבעת ימי השבוע" : `יום ${r.days[0]} מתוך 7`
                  }
                >
                  {WEEK.map((d) => {
                    const on = (r.days as readonly number[]).includes(d);
                    return (
                      <span
                        key={d}
                        className={cn(
                          "flex h-12 items-center justify-center text-[1.05rem] font-bold tabular-nums lg:h-14",
                          !on && "border border-ink/25 text-ink/45",
                          on && r.days.length === 1 && "bg-flare text-ink",
                          on && r.days.length > 1 && "bg-ink text-bone",
                        )}
                      >
                        {d}
                      </span>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
          <WeekValue tone="light" className="mt-10 max-w-3xl" />
        </div>
      </section>

      {/* ================= עמרי ================= */}
      <section className="bg-ink text-bone">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[4/5] max-h-[40rem] w-full lg:aspect-auto lg:max-h-none lg:min-h-[44rem]">
            <Image
              src={omri.image}
              alt={omri.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[60%_20%]"
            />
          </div>
          <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:py-20 lg:pe-10 lg:ps-16">
            <h2 className={h2}>{omri.title}</h2>
            {omri.body.map((p) => (
              <p key={p} className="mt-5 max-w-[32rem] text-[1.1rem] lg:text-[1.2rem]">
                {p}
              </p>
            ))}
            <p className="mt-8">
              <span className="block text-[1.2rem] font-bold">{omri.sign}</span>
              <span className="block text-base text-bone/75">{omri.role}</span>
            </p>
            <CtaLink className="mt-8 w-full sm:w-fit">{freeWeekCta}</CtaLink>
          </div>
        </div>
      </section>

      {/* ================= הוכחות ================= */}
      {lead && (
        <section className="bg-ink-3 text-bone">
          <div className={cn(wrap, "py-16 lg:py-24")}>
            <h2 className={h2}>{proof.title}</h2>
            <p className="mt-3 text-bone/75">{proof.sub}</p>

            <figure className="mt-9 lg:mt-12">
              <blockquote className="max-w-[58rem] text-[1.45rem] font-bold leading-[1.4] sm:text-[1.8rem] lg:text-[2.2rem] lg:leading-[1.3]">
                {lead.quote}
              </blockquote>
              <Person name={lead.name} role={lead.role} />
            </figure>

            <div className="mt-12 grid gap-x-12 gap-y-10 border-t border-bone/25 pt-10 md:grid-cols-[1fr_1.35fr]">
              {rest.map((t) => (
                <figure key={t.id}>
                  <blockquote className="leading-[1.7]">{t.quote}</blockquote>
                  <Person name={t.name} role={t.role} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= למי זה + איפה + שאלות ================= */}
      <section className="bg-bone text-ink">
        <div className={cn(wrap, "grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24")}>
          <div>
            <h2 className={h2}>{fit.title}</h2>

            <h3 className="mt-8 text-[1.25rem] font-bold">{fit.yesTitle}</h3>
            <ul className="mt-2">
              {fit.yes.map((x) => (
                <FitRow key={x} yes>
                  {x}
                </FitRow>
              ))}
            </ul>
            <h3 className="mt-7 text-[1.25rem] font-bold">{fit.noTitle}</h3>
            <ul className="mt-2">
              {fit.no.map((x) => (
                <FitRow key={x}>{x}</FitRow>
              ))}
            </ul>

            <h3 className="mt-10 text-[1.25rem] font-bold">{fit.centersTitle}</h3>
            <dl className="mt-3">
              {centers.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-ink/25 py-3.5"
                >
                  <dt className="display-he text-[1.5rem]">{c.city}</dt>
                  <dd>
                    {isSet(c.trainingDay) && isSet(c.trainingTime)
                      ? `${c.trainingDay}, ${c.trainingTime}`
                      : fit.timeTbd}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className={h2}>{faq.title}</h2>
            <div className="mt-8 border-b border-ink/25">
              {faq.items.map((f, i) => (
                <details key={f.q} open={i === 0} className="faq-item border-t border-ink/25">
                  <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-[1.15rem] font-bold leading-snug">
                    {f.q}
                    <svg
                      aria-hidden
                      viewBox="0 0 16 16"
                      className="h-4 w-4 shrink-0"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M0 8h16" />
                      <path d="M8 0v16" className="faq-bar-v" />
                    </svg>
                  </summary>
                  <p className="max-w-[36rem] pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= סגירה ================= */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src={final.image}
            alt={final.imageAlt}
            fill
            sizes="100vw"
            className="object-cover object-[38%_50%] brightness-[0.62] lg:object-[50%_55%] lg:brightness-[0.5]"
          />
        </div>
        <div
          className={cn(
            wrap,
            "relative grid items-center gap-8 pb-16 lg:min-h-[46rem] lg:grid-cols-[26rem_minmax(0,1fr)] lg:gap-16 lg:py-20",
          )}
        >
          <div className="-mt-12 lg:mt-0 lg:self-end">
            <h2 className="display-he text-[3.1rem] sm:text-[4.5rem] lg:whitespace-nowrap lg:text-[3.8rem] xl:text-[5.4rem]">
              {final.title}
            </h2>
            <p className="mt-4 max-w-[30rem] text-[1.1rem] lg:text-[1.25rem]">{final.body}</p>
            <FreeWeekDeadline className="mt-6 max-w-[30rem]" />
          </div>
          <div className="-mx-5 md:mx-0 lg:order-first">
            <FreeWeekForm id="start-2" />
          </div>
        </div>
      </section>

      <footer className="bg-ink pb-24 text-[0.95rem] text-bone/75 lg:pb-0">
        <div
          className={cn(
            wrap,
            "flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-bone/20 py-6",
          )}
        >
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
            {ask && (
              <a
                href={ask}
                target="_blank"
                rel="noreferrer noopener"
                className="flex min-h-11 items-center hover:text-bone"
              >
                וואטסאפ
              </a>
            )}
          </nav>
        </div>
      </footer>

      <StickyCta />
    </div>
  );
}

function Person({ name, role }: { name: string; role: string }) {
  return (
    <figcaption className="mt-5">
      <span className="font-bold">{name}</span>
      <span className="text-bone/75">, {role}</span>
    </figcaption>
  );
}

function FitRow({ yes, children }: { yes?: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-4 border-t border-ink/25 py-3.5">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        className={cn("mt-1 h-5 w-5 shrink-0", yes ? "text-ink" : "text-ink/45")}
      >
        {yes ? <circle cx="12" cy="12" r="9" /> : <path d="M4 4l16 16M20 4L4 20" />}
      </svg>
      {children}
    </li>
  );
}
