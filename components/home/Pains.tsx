import Section from "@/components/ui/Section";
import { homePains } from "@/data/trial";
import { delay } from "@/lib/cn";

/** שלושה משפטים שההורה כבר אמר בבית, ומה עושים איתם */
export default function Pains() {
  return (
    <Section tone="ink" compact>
      <h2 className="display-he t-h1-he text-bone" data-reveal>
        מכירים את זה?
      </h2>
      <ul className="mt-8 grid gap-px bg-asphalt/30 md:mt-12 md:grid-cols-3">
        {homePains.map((p, i) => (
          <li key={p.pain} className="bg-ink py-6 md:px-7 md:py-8" data-reveal style={delay(80 * i)}>
            <p className="display-he text-[1.3rem] leading-snug text-bone md:text-[1.5rem]">{p.pain}</p>
            <p className="body-he mt-3 text-[1rem] text-bone/70">{p.answer}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
