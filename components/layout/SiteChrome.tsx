"use client";

import { usePathname } from "next/navigation";

/**
 * עמודים שרצים בלי ההדר והפוטר של האתר.
 * דף נחיתה עובד עם פעולה אחת, ותפריט הוא עשר דרכים לצאת ממנה.
 */
const BARE_ROUTES = ["/free-week", "/free-week-b"];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (BARE_ROUTES.includes(pathname)) return null;
  return <>{children}</>;
}
