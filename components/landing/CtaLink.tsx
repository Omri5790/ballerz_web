import { cn } from "@/lib/cn";

/** הכפתור הראשי של דף הנחיתה. תמיד מוביל לטופס. */
export function ctaClass(className?: string) {
  return cn(
    "group relative inline-flex min-h-14 items-center justify-between gap-6 overflow-hidden bg-flare px-6 py-4",
    "text-[1.05rem] font-bold leading-none text-ink transition-colors duration-500 hover:text-bone",
    className,
  );
}

export function CtaInner({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span
        aria-hidden
        className="absolute inset-0 origin-right scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 24 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="relative z-10 h-2.5 w-6 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1.5"
      >
        <path d="M24 6H1M7 1L1 6l6 5" />
      </svg>
    </>
  );
}

export default function CtaLink({
  children,
  href = "#start",
  className,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a href={href} className={ctaClass(className)}>
      <CtaInner>{children}</CtaInner>
    </a>
  );
}
