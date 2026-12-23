import { Container } from "@/components/ui/Section";
import { weekly } from "@/data/weekly";

const n = (v: number) => v.toLocaleString("en-US");
const short = (ymd: string) => `${Number(ymd.slice(8))}.${Number(ymd.slice(5, 7))}`;

/** מה השחקנים עשו השבוע מעבר לאימוני הקבוצה. מקור: data/weekly.ts */
export default function WeeklyNumbers() {
  if (!weekly.published) return null;
  return (
    <section aria-label="המספרים של השבוע" className="border-t border-asphalt/35 bg-ink-2 text-bone">
      <Container className="grid gap-8 py-12 md:grid-cols-[1.2fr_auto_auto_auto] md:items-end md:gap-16 md:py-16">
        <div>
          <p className="body-he text-sm text-asphalt-2">
            <bdi>{`${short(weekly.from)} – ${short(weekly.to)}`}</bdi>
          </p>
          <h2 className="body-he mt-2 text-2xl font-bold leading-tight md:text-3xl">
            מה השחקנים שלנו עשו השבוע, מעבר לאימוני הקבוצה
          </h2>
          <p className="body-he mt-3 text-sm text-asphalt-2">
            {`לפי דיווחי השחקנים באפליקציה. ב-28 הימים האחרונים: ${n(weekly.shots28)} זריקות ו-${n(weekly.workouts28)} אימונים.`}
          </p>
        </div>
        <Figure value={weekly.shots} label="זריקות" flare />
        <Figure value={weekly.workouts} label="אימונים" />
        {weekly.legs > 0 && <Figure value={weekly.legs} label="מתוכם רגליים ואתלטיות" />}
      </Container>
    </section>
  );
}

function Figure({ value, label, flare }: { value: number; label: string; flare?: boolean }) {
  return (
    <div>
      <p className={`display text-[4.5rem] leading-none md:text-[6rem] ${flare ? "text-flare" : ""}`}>{n(value)}</p>
      <p className="body-he mt-2 text-lg font-bold">{label}</p>
    </div>
  );
}
