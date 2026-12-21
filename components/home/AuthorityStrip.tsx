import { Container } from "@/components/ui/Section";
import { authorityPublished } from "@/data/authority";
import { delay } from "@/lib/cn";

/**
 * פס סמכות. מיד אחרי ה-Hero, לפני שמבקשים משהו מהמבקר.
 * מקור הנתונים ואישורם: data/authority.ts
 */
export default function AuthorityStrip({ tone = "bone" }: { tone?: "bone" | "ink" }) {
  if (authorityPublished.length === 0) return null;
  const onBone = tone === "bone";

  return (
    <section
      aria-label="מי עומד מאחורי BALLERZ"
      className={onBone ? "bg-bone text-ink" : "bg-ink-2 text-bone"}
    >
      <Container className="py-10 md:py-14">
        <ul
          className={`grid grid-cols-2 gap-px lg:grid-cols-4 ${onBone ? "bg-ink/12" : "bg-asphalt/30"}`}
        >
          {authorityPublished.map((a, i) => (
            <li
              key={a.id}
              className={`flex flex-col justify-between gap-4 p-5 md:p-7 ${onBone ? "bg-bone" : "bg-ink-2"}`}
              data-reveal
              style={delay(80 * i)}
            >
              <span className="display text-[2.1rem] leading-none text-flare md:text-[2.9rem]">
                {a.value}
              </span>
              <span>
                <span
                  className={`body-he block text-[0.95rem] leading-snug md:text-base ${onBone ? "text-ink" : "text-bone"}`}
                >
                  {a.he}
                </span>
                <span
                  className={`spec spec-sm mt-2 block ${onBone ? "text-ink/45" : "text-asphalt-2"}`}
                >
                  {a.en}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
