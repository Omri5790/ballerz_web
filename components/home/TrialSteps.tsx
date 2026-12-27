import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { trial } from "@/data/trial";
import { cta } from "@/data/site";
import { delay } from "@/lib/cn";

/** איך נראה אימון הניסיון. זו ההצעה של דף הבית. */
export default function TrialSteps() {
  return (
    <Section id="how-trial" tone="bone" compact>
      <h2 className="display-he t-h1-he text-ink" data-reveal>
        {trial.title[0]} <span className="bg-flare px-2">{trial.title[1]}</span>
      </h2>
      <p className="body-he lead mt-4 text-ink/75" data-reveal style={delay(80)}>
        {trial.lead}
      </p>

      <ol className="mt-8 grid md:mt-12 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-x-8">
        {trial.steps.map((s, i) => (
          <li
            key={s.he}
            className="grid grid-cols-[3rem_minmax(0,1fr)] border-t-2 border-ink py-6 md:block"
            data-reveal
            style={delay(90 * i)}
          >
            <span className="display text-[2.4rem] leading-none text-flare md:text-[3.4rem]">{i + 1}</span>
            <div>
              <h3 className="display-he text-[1.35rem] text-ink md:mt-5 md:text-[1.45rem]">{s.he}</h3>
              <p className="body-he mt-2 text-[1rem] text-ink/75">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-col gap-5 md:mt-10 md:flex-row md:items-center md:gap-8" data-reveal>
        <Button href="#trial" variant="flare" size="lg" className="shrink-0">
          {cta.trial.label}
        </Button>
        <p className="body-he text-[1rem] text-ink/75">{trial.after}</p>
      </div>
    </Section>
  );
}
