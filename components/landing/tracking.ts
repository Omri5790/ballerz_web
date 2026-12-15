type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean };

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

/** אירוע המרה לפיקסל, אם הוא מוגדר. בלי פרטים אישיים. */
export function trackLead() {
  window.fbq?.("track", "Lead");
}

/**
 * מאיפה הגיע הליד, מתוך הקישור של הקמפיין:
 * /free-week?utm_source=instagram&utm_campaign=story-1  →  "instagram / story-1"
 */
export function campaignSource(): string {
  const q = new URLSearchParams(window.location.search);
  return ["utm_source", "utm_campaign"]
    .map((k) => (q.get(k) ?? "").replace(/[^\p{L}\p{N} _.-]/gu, "").slice(0, 40).trim())
    .filter(Boolean)
    .join(" / ");
}
