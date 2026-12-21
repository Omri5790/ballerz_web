import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import AuthorityStrip from "@/components/home/AuthorityStrip";
import AppShowcase from "@/components/sections/AppShowcase";
import FounderStrip from "@/components/home/FounderStrip";
import FinalCta from "@/components/sections/FinalCta";
import { parentSteps } from "@/data/parentsPage";
import {
  personalCoaching,
  coachingCompare,
  coachingCompareNote,
  coachingFaq,
} from "@/data/personalCoaching";
import { cta } from "@/data/site";
import { delay } from "@/lib/cn";

export const metadata: Metadata = {
  title: "מאמן כדורסל אישי? תוכנית אישית לשחקנים | מודיעין וירושלים",
  description:
    "מחפשים מאמן כדורסל אישי במודיעין או בירושלים? ב-BALLERZ מקבלים תוכנית אישית: שיחת אפיון, תוכנית באפליקציה, אימון בקבוצה קטנה ומדידה. מכיתה ה׳ ומעלה, ומענה אישי לשחקנים בוגרים.",
  alternates: { canonical: "/personal-coaching" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: coachingFaq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function PersonalCoachingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHero
        eyebrow="PERSONAL COACHING?"
        meta="A PLAN, NOT AN HOUR"
        image="/media/player-reps.jpg"
        titleEn={
          <>
            MORE THAN
            <br />
            AN HOUR<span className="text-flare">.</span>
          </>
        }
        titleHe={personalCoaching.titleHe}
        lead={personalCoaching.lead}
      >
        <div className="flex flex-wrap gap-4">
          <Button href={cta.join.href} variant="flare" size="lg">
            {cta.join.label}
          </Button>
          <Button href="#difference" variant="bone" size="lg">
            מה ההבדל
          </Button>
        </div>
      </PageHero>

      <AuthorityStrip />

      {/* 01: תשובה ישרה */}
      <Section index="01" label="STRAIGHT ANSWER" meta="NO BAIT" tone="ink">
        <div className="grid gap-8 md:grid-cols-12 md:gap-14">
          <h2 className="display-he t-h1-he text-bone md:col-span-6" data-reveal>
            {personalCoaching.straightTitle}
          </h2>
          <div className="body-he space-y-4 text-bone/80 md:col-span-6 md:pt-3">
            {personalCoaching.straight.map((p, i) => (
              <p
                key={p}
                className={i === 2 ? "lead border-s-2 border-flare ps-4 text-bone" : "lead"}
                data-reveal
                style={delay(80 * i)}
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div
          className="mt-12 flex flex-col gap-6 border border-flare bg-ink-2 p-6 md:mt-16 md:flex-row md:items-center md:justify-between md:p-8"
          data-reveal
        >
          <div className="max-w-2xl">
            <span className="spec text-flare">ADULT &amp; PRO PLAYERS</span>
            <p className="display-he mt-3 text-[1.35rem] text-bone">{personalCoaching.adultsTitle}</p>
            <p className="body-he mt-2 text-bone/80">{personalCoaching.adults}</p>
          </div>
          <Button href={cta.join.href} variant="flare" size="lg" className="shrink-0">
            {cta.join.label}
          </Button>
        </div>
      </Section>

      {/* 02: ההשוואה */}
      <Section id="difference" index="02" label="THE DIFFERENCE" meta="ONE HOUR VS A PLAN" tone="bone">
        <p className="display t-h1 text-ink" data-reveal>
          ONE HOUR<span className="text-flare">.</span>
          <br />
          SEVEN DAYS<span className="text-flare">.</span>
        </p>

        <div className="mt-12 md:mt-16" role="table" aria-label="שעה בודדת מול תוכנית">
          <div
            role="row"
            className="hidden grid-cols-12 gap-px border-b border-ink/20 pb-4 md:grid"
          >
            <span role="columnheader" className="col-span-3" />
            <span role="columnheader" className="col-span-4 flex items-baseline gap-3">
              <span className="spec text-ink/50">ONE HOUR</span>
              <span className="label-he text-ink/50">שעה בודדת</span>
            </span>
            <span role="columnheader" className="col-span-5 flex items-baseline gap-3">
              <span className="spec text-flare">THE PLAN</span>
              <span className="label-he text-flare">התכנית</span>
            </span>
          </div>
          {coachingCompare.map((r, i) => (
            <div
              key={r.q}
              role="row"
              className="grid gap-3 border-b border-ink/15 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              data-reveal
              style={delay(70 * i)}
            >
              <p role="rowheader" className="display-he text-[1.15rem] text-ink md:col-span-3">
                {r.q}
              </p>
              <p role="cell" className="body-he text-[0.98rem] text-ink/50 md:col-span-4">
                <span className="label-he me-2 text-ink/40 md:hidden">שעה בודדת:</span>
                {r.hour}
              </p>
              <p
                role="cell"
                className="body-he border-s-2 border-flare ps-4 text-[1rem] text-ink md:col-span-5"
              >
                <span className="label-he me-2 text-flare md:hidden">התכנית:</span>
                {r.plan}
              </p>
            </div>
          ))}
        </div>
        <p className="body-he mt-6 text-sm text-ink/55" data-reveal>
          {coachingCompareNote}
        </p>
      </Section>

      {/* 03: איך זה עובד */}
      <Section index="03" label="HOW IT WORKS" meta="4 STEPS" tone="ink">
        <h2 className="display-he t-h1-he max-w-3xl text-bone" data-reveal>
          ככה נראה היחס האישי אצלנו.
        </h2>
        <ol className="mt-12 grid gap-px bg-asphalt/30 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {parentSteps.map((s, i) => (
            <li key={s.index} className="bg-ink-2 p-6 md:p-7" data-reveal style={delay(90 * i)}>
              <div className="flex items-baseline gap-3">
                <span className="spec text-flare">{s.index}</span>
                <span className="spec spec-sm text-asphalt-2">{s.en}</span>
              </div>
              <h3 className="display-he mt-4 text-[1.2rem] text-bone">{s.he}</h3>
              <p className="body-he mt-2 text-[0.95rem] text-bone/70">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-4" data-reveal>
          <Button href={cta.join.href} variant="flare" size="lg">
            {cta.join.label}
          </Button>
          <Button href="/parents" variant="bone" size="lg">
            המדריך המלא להורים
          </Button>
        </div>
      </Section>

      {/* 04: האפליקציה */}
      <AppShowcase index="04" />

      {/* 05: המאמן */}
      <FounderStrip index="05" />

      {/* 06: שאלות */}
      <Section id="faq" index="06" label="FAQ" meta="STRAIGHT ANSWERS" tone="ink">
        <h2 className="display-he t-h1-he text-bone" data-reveal>
          שאלות של הורים שחיפשו מאמן אישי
        </h2>
        <div className="mt-10 max-w-4xl">
          {coachingFaq.map((f) => (
            <details
              key={f.q}
              className="faq-item group border-b border-asphalt/30 first:border-t first:border-asphalt/30"
              data-reveal
            >
              <summary className="display-he flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-[1.1rem] text-bone">
                {f.q}
                <span aria-hidden className="text-flare transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="body-he pb-6 text-[0.98rem] leading-[1.8] text-bone/75">
                {f.a}
                {f.q === "איפה זה קורה?" && (
                  <>
                    {" "}
                    <Link href="/centers" className="link-flare text-bone">
                      למרכזים
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
