import Section from "@/components/ui/Section";
import Testimonials from "@/components/sections/Testimonials";
import { delay } from "@/lib/cn";

/** שלוש המלצות בכל עמוד, לא כולן: דף הבית ועמוד ההורים מציגים המלצות שונות */
export default function Proof({ ids = ["zach", "chen", "gilad"] }: { ids?: readonly string[] }) {
  return (
    <Section id="proof" tone="ink2" compact>
      <h2 className="display-he t-h1-he text-bone" data-reveal>
        מה כתבו לנו
      </h2>
      <p className="body-he mt-3 text-bone/70" data-reveal style={delay(80)}>
        הודעות אמיתיות. לא כתבנו אף מילה בשמם.
      </p>
      <div className="mt-8 md:mt-12">
        <Testimonials ids={ids} />
      </div>
    </Section>
  );
}
