import Section from "@/components/ui/Section";
import FreeWeekForm from "@/components/landing/FreeWeekForm";
import { trial } from "@/data/trial";
import { centers } from "@/data/centers";
import { cta, whatsappLink } from "@/data/site";
import { delay } from "@/lib/cn";

/** ערך שעוד לא מולא ב-data/centers.ts נראה כמו [TIME], ולא מוצג למבקר */
const isSet = (v: string) => v.trim() !== "" && !v.startsWith("[");

/** סוף דף הבית ועמוד ההורים: איפה, מתי, מה להביא, והטופס. פעולה אחת. */
export default function TrialForm() {
  const ask = whatsappLink(trial.question);

  return (
    <Section id="trial" tone="ink" compact>
      <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_30rem] lg:gap-20">
        <div>
          <h2 className="display-he t-h1-he text-bone" data-reveal>
            {trial.formTitle}
          </h2>
          <p className="body-he lead mt-4 max-w-xl text-bone/80" data-reveal style={delay(80)}>
            {trial.formLead}
          </p>
          <p className="body-he mt-5 max-w-xl border-s-4 border-flare ps-4 !font-bold text-bone" data-reveal>
            {trial.spots}
          </p>

          <dl className="mt-8 max-w-xl" data-reveal style={delay(120)}>
            {centers.map((c) => (
              <div key={c.id} className="border-t border-asphalt/40 py-4">
                <dt className="display-he text-[1.3rem] text-bone">{c.city}</dt>
                <dd className="body-he mt-1 text-[1rem] text-bone/75">
                  {isSet(c.trainingDay) && isSet(c.trainingTime) ? (
                    <>
                      <span className="!font-bold text-bone">
                        {c.trainingDay}, {c.trainingTime}
                      </span>
                      {isSet(c.location) && <span className="block">{c.location}</span>}
                    </>
                  ) : (
                    trial.timeTbd
                  )}
                </dd>
              </div>
            ))}
            <div className="border-y border-asphalt/40 py-4">
              <dt className="display-he text-[1.3rem] text-bone">{trial.bringTitle}</dt>
              <dd className="body-he mt-1 text-[1rem] text-bone/75">{trial.bring}</dd>
            </div>
          </dl>
        </div>

        <div>
          <div className="-mx-5 md:mx-0">
            <FreeWeekForm id="trial-form" cta={cta.trial.label} whatsapp={trial.whatsapp} />
          </div>
          {ask && (
            <p className="body-he mt-5 text-[0.95rem] text-bone/75">
              יש שאלה לפני?{" "}
              <a href={ask} target="_blank" rel="noreferrer noopener" className="link-flare text-bone">
                כתבו לנו בוואטסאפ
              </a>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
