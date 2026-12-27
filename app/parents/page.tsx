import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import AppShowcase from "@/components/sections/AppShowcase";
import Proof from "@/components/home/Proof";
import TrialForm from "@/components/sections/TrialForm";
import StickyCta from "@/components/landing/StickyCta";
import Faq from "@/components/sections/Faq";
import Membership from "@/components/home/Membership";
import Centers from "@/components/sections/Centers";
import { faq } from "@/data/faq";
import { parentsPage, parentSteps, parentFit } from "@/data/parentsPage";
import { parents } from "@/data/community";
import { cta } from "@/data/site";
import { delay } from "@/lib/cn";

export const metadata: Metadata = {
  title: "פיתוח שחקני כדורסל לנוער: המדריך להורים | מודיעין וירושלים",
  description:
    "הילד מתאמן הרבה ולא מקבל דקות? ככה עובד מועדון BALLERZ: שיחת אפיון, תוכנית אישית באפליקציה, אימון בקבוצה קטנה ומדידה מול נקודת הפתיחה. מכיתה ה׳ ומעלה.",
  alternates: { canonical: "/parents" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

/**
 * העמוד המלא של המועדון, להורים ולשחקנים (2026-12-21).
 * דף הבית הוא הדלת, וכאן כל הפירוט: איך זה עובד, מה כוללת החברות, מרכזים ושאלות.
 * לא חוזרים כאן על הכאבים, הסמכות והמאמן: הם בדף הבית (2026-12-27).
 * פעולה אחת בכל העמוד: תיאום אימון ניסיון.
 */
export default function ParentsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div data-sticky-after>
      <PageHero
        eyebrow="FOR PARENTS"
        meta="WHAT YOU SHOULD KNOW"
        image="/media/coach-teaching.jpg"
        titleEn={
          <>
            MORE PRACTICE
            <br />
            IS NOT A PLAN<span className="text-flare">.</span>
          </>
        }
        titleHe={parentsPage.titleHe}
        lead={parentsPage.lead}
      >
        <div className="flex flex-wrap gap-4">
          <Button href="#trial" variant="flare" size="lg">
            {cta.trial.label}
          </Button>
          <Button href="#how" variant="bone" size="lg">
            איך זה עובד
          </Button>
        </div>
      </PageHero>
      </div>

      {/* 01: השיטה */}
      <Section id="how" index="01" label="THE METHOD" meta="4 STEPS" tone="bone" compact>
        <div className="grid gap-8 md:grid-cols-12 md:gap-14">
          <p className="display t-h1 text-ink md:col-span-6" data-reveal>
            ONE PROBLEM.
            <br />
            <span className="text-flare">ONE PLAN.</span>
          </p>
          <h2 className="display-he t-h2-he text-ink md:col-span-6 md:pt-3" data-reveal style={delay(100)}>
            לא עובדים על הכול. עובדים על הדבר שעוצר אותו עכשיו.
          </h2>
        </div>

        <ol className="mt-12 grid gap-px bg-ink/12 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {parentSteps.map((s, i) => (
            <li key={s.index} className="bg-bone p-6 md:p-7" data-reveal style={delay(90 * i)}>
              <div className="flex items-baseline gap-3">
                <span className="spec text-flare">{s.index}</span>
                <span className="spec spec-sm text-ink/45">{s.en}</span>
              </div>
              <h3 className="display-he mt-4 text-[1.2rem] text-ink">{s.he}</h3>
              <p className="body-he mt-2 text-[0.95rem] text-ink/70">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-5" data-reveal>
          <Button href="#trial" variant="flare" size="lg">
            {cta.trial.label}
          </Button>
          <span className="body-he text-sm text-ink/60">האימון הראשון עלינו, בלי התחייבות.</span>
        </div>
      </Section>

      {/* 02: האפליקציה */}
      <AppShowcase index="02" />

      {/* 03: מה כוללת החברות */}
      <Membership index="03" />

      {/* 04: למי זה מתאים, ומה אנחנו לא מבטיחים */}
      <Section index="04" label="STRAIGHT TALK" meta="FIT" tone="ink2" compact>
        <h2 className="display-he t-h1-he max-w-3xl text-bone" data-reveal>
          זה לא מתאים לכל ילד. וזה בסדר.
        </h2>

        <div className="mt-12 grid gap-px bg-asphalt/30 md:grid-cols-2">
          <div className="bg-ink-2 p-6 md:p-8" data-reveal>
            <span className="spec text-flare">A GOOD FIT</span>
            <ul className="body-he mt-5 space-y-3 text-bone/85">
              {parentFit.yes.map((y) => (
                <li key={y} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-flare" aria-hidden />
                  {y}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-ink-2 p-6 md:p-8" data-reveal style={delay(100)}>
            <span className="spec text-asphalt-2">NOT A FIT</span>
            <ul className="body-he mt-5 space-y-3 text-bone/60">
              {parentFit.no.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-asphalt" aria-hidden />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-s-2 border-flare bg-ink p-6 md:p-7" data-reveal>
          <span className="spec text-asphalt-2">WHAT WE DON&apos;T PROMISE</span>
          <p className="body-he mt-3 text-[1rem] text-bone/85">{parents.honest}</p>
        </div>
      </Section>

      <Proof ids={["merav", "sarit", "renana"]} />

      {/* 05: מרכזים */}
      <Centers index="05" />

      {/* 06: שאלות */}
      <Faq index="06" />

      <TrialForm />
      <StickyCta label={cta.trial.label} href="#trial" untilForm />
    </>
  );
}
