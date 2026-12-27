"use client";

import { useEffect, useState } from "react";
import { freeWeekCta } from "@/data/freeWeek";
import CtaLink from "@/components/landing/CtaLink";
import { cn } from "@/lib/cn";

/**
 * פס תחתון במובייל. מופיע רק אחרי שעברו את הטופס הראשון (או את [data-sticky-after],
 * בדף שבו הטופס בסוף), וכל עוד אף טופס לא על המסך.
 */
export default function StickyCta({
  label = freeWeekCta,
  href,
  untilForm = false,
}: {
  label?: string;
  href?: string;
  /** נעלם אחרי שעברו את הטופס האחרון, כדי לא לכסות את הפוטר */
  untilForm?: boolean;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const forms = Array.from(document.querySelectorAll("[data-lead-form]"));
    if (!forms.length) return;
    const after = document.querySelector("[data-sticky-after]") ?? forms[0];
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === after && e.target !== forms[0]) continue;
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      const passed = after.getBoundingClientRect().bottom < 0;
      const done = untilForm && forms[forms.length - 1].getBoundingClientRect().bottom < 0;
      setShow(passed && !done && visible.size === 0);
    });
    new Set([after, ...forms]).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [untilForm]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 bg-ink p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
        show ? "visible translate-y-0" : "invisible translate-y-full",
      )}
    >
      <CtaLink href={href} className="w-full">{label}</CtaLink>
    </div>
  );
}
