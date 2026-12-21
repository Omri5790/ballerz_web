import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Ticker from "@/components/ui/Ticker";
import MediaSlot from "@/components/ui/MediaSlot";
import { elements } from "@/data/elements";
import { workshop, beatBallerz, workshopFit, workshopCta } from "@/data/schools";
import { delay } from "@/lib/cn";

/**
 * סדנת ELEMENTS: הדרך של בית ספר להכיר את השיטה לפני תכנית ארוכה.
 * המבנה: מה זו הסדנה → משימות לדוגמה → הלולאה → BEAT BALLERZ (השיא) → למה זה מתאים → CTA.
 * ה-CTA מוביל לטופס הקיים (#school-contact). בטופס יש אפשרות "סדנת ELEMENTS (היכרות)".
 */
export default function ElementsWorkshop({ index }: { index: string }) {
  const pickable = elements.filter((e) => workshop.pickFrom.includes(e.en));

  return (
    <>
      <Section id="workshop" index={index} label={workshop.en} meta="≈90 MIN · 2–3 ELEMENTS" tone="ink2">
        {/* פתיחה */}
        <div className="grid gap-8 md:grid-cols-12 md:gap-14">
          <div className="md:col-span-6">
            <h2 className="display t-h1" data-reveal>
              PLAY THE
              <br />
              ELEMENTS<span className="text-flare">.</span>
            </h2>
            <p className="display-he t-h2-he mt-4 text-bone" data-reveal style={delay(90)}>
              {workshop.he}
            </p>
          </div>
          <div className="md:col-span-6 md:pt-4">
            <p className="body-he lead text-bone/85" data-reveal style={delay(120)}>
              {workshop.lead}
            </p>
            <p className="body-he mt-4 border-s-2 border-flare ps-4 text-bone/70" data-reveal style={delay(160)}>
              {workshop.choose}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" data-reveal style={delay(200)}>
              {pickable.map((e) => (
                <li
                  key={e.en}
                  className="flex items-baseline gap-2 border border-asphalt/45 px-3 py-2"
                >
                  <span className="display display-wide text-[0.72rem] leading-none text-asphalt-2">
                    {e.en}
                  </span>
                  <span className="label-he text-sm text-bone">{e.he}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* מפרט קצר */}
        <dl className="mt-12 grid grid-cols-2 gap-px bg-asphalt/30 lg:grid-cols-4" data-reveal>
          {workshop.spec.map((s) => (
            <div key={s.label} className="bg-ink p-5 md:p-6">
              <dt className="spec spec-sm text-asphalt-2">{s.label}</dt>
              <dd className="display-he mt-2.5 text-[1.02rem] text-bone">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* משימות לדוגמה */}
        <div className="mt-16 md:mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="display t-h3" data-reveal>
              ONE TASK. ONE ELEMENT<span className="text-flare">.</span>
            </h3>
            <p className="body-he max-w-md text-sm text-asphalt-2" data-reveal style={delay(80)}>
              {workshop.tasksIntro}
            </p>
          </div>
          <ul className="mt-8 grid gap-px bg-asphalt/30 md:grid-cols-3">
            {workshop.tasks.map((t, i) => (
              <li key={t.en} className="group bg-ink p-7 md:p-8" data-reveal style={delay(70 * i)}>
                <div className="flex items-baseline justify-between gap-4 border-b border-asphalt/30 pb-4">
                  <span className="spec text-flare">TASK {String(i + 1).padStart(2, "0")}</span>
                  <span className="display display-wide text-[0.8rem] leading-none text-asphalt-2">
                    {t.en}
                  </span>
                </div>
                <p className="display-he mt-5 text-[1.35rem] text-bone">{t.he}</p>
                <p className="body-he mt-3 text-[0.96rem] leading-[1.8] text-bone/75">{t.task}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* הלולאה */}
        <div className="mt-16 md:mt-24">
          <h3 className="display t-h3" data-reveal>
            THE LOOP<span className="text-flare">.</span>
          </h3>
          <ol className="mt-8 grid grid-cols-2 gap-px bg-asphalt/30 md:grid-cols-4">
            {workshop.loop.map((step, i) => {
              const last = i === workshop.loop.length - 1;
              return (
                <li
                  key={step.en}
                  className={
                    "relative p-6 md:p-8 " + (last ? "bg-flare text-ink" : "bg-ink text-bone")
                  }
                  data-reveal
                  style={delay(80 * i)}
                >
                  <span className={"spec " + (last ? "text-ink/70" : "text-flare")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="display mt-6 text-[1.5rem] leading-none md:text-[2rem]">{step.en}</p>
                  <p className={"label-he mt-2 " + (last ? "text-ink" : "text-bone/80")}>{step.he}</p>
                  <span
                    aria-hidden
                    className={
                      "absolute end-5 top-5 text-[1.4rem] leading-none md:text-[1.8rem] " +
                      (last ? "text-ink" : "text-asphalt-2")
                    }
                  >
                    {last ? "↻" : "←"}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="body-he mt-5 max-w-2xl text-sm text-asphalt-2" data-reveal>
            {workshop.loopNote}
          </p>
        </div>
      </Section>

      {/* BEAT BALLERZ: השיא של הסדנה. מודגש כאירוע, לא כמוצר נפרד */}
      <div className="bg-flare text-ink">
        <Ticker items={beatBallerz.happening} tone="ink" fast />
        <div className="mx-auto w-full max-w-[1480px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
          <div className="flex items-center gap-4 pb-8 text-ink/70">
            <span className="inline-block h-2 w-2 shrink-0 bg-ink" aria-hidden />
            <span className="spec text-ink">{beatBallerz.kicker}</span>
            <span aria-hidden className="h-px flex-1 bg-ink/25" />
          </div>

          <h3 className="display t-mega leading-[0.85]" data-reveal="rise">
            BEAT
            <br />
            BALLERZ<span className="text-bone">.</span>
          </h3>
          <p className="display-he t-h2-he mt-5" data-reveal style={delay(90)}>
            {beatBallerz.he}
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-6">
              <p className="body-he lead text-ink" data-reveal>
                {beatBallerz.lead}
              </p>
              <p className="spec spec-sm mt-8 text-ink/60">BY GROUP SIZE</p>
              <ul className="mt-3 border-t border-ink/25">
                {beatBallerz.formats.map((f, i) => (
                  <li
                    key={f}
                    className="flex items-baseline gap-4 border-b border-ink/25 py-3.5"
                    data-reveal
                    style={delay(50 * i)}
                  >
                    <span className="spec w-6 shrink-0 text-ink/60">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display-he text-[1.05rem]">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-6">
              <div className="border-2 border-ink" data-reveal style={delay(120)}>
                <MediaSlot
                  slot="BEAT BALLERZ · B/W · 16:9"
                  src="/media/play-reach.jpg"
                  alt="תלמיד מתמודד מול מאמן באתגר"
                  index="BB"
                  ratio="16/9"
                  sizes="(max-width: 768px) 100vw, 46vw"
                />
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {beatBallerz.vibe.map((v) => (
                  <li key={v} className="label-he bg-ink px-3 py-2 text-sm text-bone">
                    {v}
                  </li>
                ))}
              </ul>
              <p className="body-he mt-3 text-sm text-ink/70">{beatBallerz.media}</p>
            </div>
          </div>

          <p
            className="body-he mt-12 max-w-3xl border-s-4 border-ink ps-5 text-[1.05rem] leading-[1.8] text-ink"
            data-reveal
          >
            {beatBallerz.why}
          </p>
        </div>
      </div>

      {/* למה זה מתאים + CTA */}
      <Section tone="ink2">
        <h3 className="display t-h2" data-reveal>
          WHY IT FITS
          <br />A SCHOOL<span className="text-flare">.</span>
        </h3>
        <ul className="mt-10 grid gap-px bg-asphalt/30 md:grid-cols-3">
          {workshopFit.map((p, i) => (
            <li key={p.en} className="bg-ink p-7 md:p-8" data-reveal style={delay(70 * i)}>
              <span className="spec text-flare">{String(i + 1).padStart(2, "0")}</span>
              <p className="display mt-6 text-[1.1rem] leading-none text-asphalt-2 md:text-[1.25rem]">
                {p.en}
              </p>
              <p className="display-he mt-2 text-[1.25rem] text-bone">{p.he}</p>
              <p className="body-he mt-3 text-[0.96rem] leading-[1.8] text-bone/75">{p.body}</p>
            </li>
          ))}
        </ul>

        <div
          className="mt-px flex flex-col gap-8 border border-flare bg-ink p-7 md:flex-row md:items-center md:justify-between md:p-10"
          data-reveal
        >
          <div className="max-w-2xl">
            <p className="display-he t-h2-he text-bone">{workshopCta.title}</p>
            <p className="body-he mt-3 text-bone/75">{workshopCta.body}</p>
          </div>
          <Button href="#school-contact" variant="flare" size="lg" className="shrink-0">
            {workshopCta.button}
          </Button>
        </div>
      </Section>
    </>
  );
}
