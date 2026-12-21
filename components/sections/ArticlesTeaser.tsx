import Link from "next/link";
import Section from "@/components/ui/Section";
import { publishedParentArticles } from "@/data/parentArticles";
import { delay } from "@/lib/cn";

/** המאמרים האחרונים להורים. מופיע בעמוד ההורים */
export default function ArticlesTeaser({ index, limit = 3 }: { index?: string; limit?: number }) {
  const items = publishedParentArticles.slice(0, limit);
  if (items.length === 0) return null;

  return (
    <Section index={index} label="FOR PARENTS" meta="NEW EVERY WEEK" tone="ink2">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="display-he t-h1-he max-w-2xl text-bone" data-reveal>
          מאמרים להורים
        </h2>
        <Link href="/articles" className="link-flare text-sm text-bone" data-reveal>
          לכל המאמרים
        </Link>
      </div>

      <ul className="mt-10 grid gap-px bg-asphalt/30 md:grid-cols-3">
        {items.map((a, i) => (
          <li key={a.slug} data-reveal style={delay(80 * i)}>
            <Link
              href={"/articles/" + a.slug}
              className="group flex h-full flex-col justify-between gap-6 bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink md:p-7"
            >
              <span>
                <span className="spec spec-sm block text-flare">
                  {a.topicEn} · {a.readingMinutes} MIN
                </span>
                <span className="display-he mt-4 block text-[1.15rem] leading-snug text-bone transition-colors duration-500 group-hover:text-flare">
                  {a.titleHe}
                </span>
                <span className="body-he mt-3 block text-sm text-asphalt-2">{a.takeaway}</span>
              </span>
              <span className="text-sm font-medium text-flare">למאמר ←</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
