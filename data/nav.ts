import { features } from "@/data/site";

export type NavItem = {
  label: string;
  labelEn: string;
  href: string;
};

/**
 * ניווט ראשי: עמוד אחד לכל קהל (2026-12-21).
 * הורים ושחקנים: /parents. בתי ספר: /schools. /method מפנה ל-/parents (301).
 * מועדונים בפוטר בלבד: קהל B2B, לא חלק ממסלול ההרשמה.
 */
export const primaryNav: NavItem[] = [
  { label: "איך זה עובד", labelEn: "HOW IT WORKS", href: "/parents" },
  { label: "מרכזים", labelEn: "CENTERS", href: "/centers" },
  { label: "מאמרים", labelEn: "ARTICLES", href: "/articles" },
  { label: "בתי ספר", labelEn: "SCHOOLS", href: "/schools" },
  { label: "אודות", labelEn: "ABOUT", href: "/about" },
];

export const footerNav: NavItem[] = [
  { label: "מרכזים", labelEn: "CENTERS", href: "/centers" },
  { label: "איך זה עובד", labelEn: "HOW IT WORKS", href: "/parents" },
  { label: "החברות", labelEn: "MEMBERSHIP", href: "/parents#membership" },
  { label: "מאמרים להורים", labelEn: "ARTICLES", href: "/articles" },
  { label: "מאמן כדורסל אישי?", labelEn: "PERSONAL COACHING", href: "/personal-coaching" },
  { label: "שאלות ותשובות", labelEn: "FAQ", href: "/parents#faq" },
  { label: "השארת פרטים", labelEn: "JOIN", href: "/join" },
];

/** עולמות נוספים — מופיעים בפוטר בעמודה נפרדת */
const allPartnerNav: NavItem[] = [
  { label: "בתי ספר", labelEn: "SCHOOLS", href: "/schools" },
  { label: "כתבות לבתי ספר", labelEn: "SCHOOL ARTICLES", href: "/schools/articles" },
  { label: "מועדונים", labelEn: "CLUBS", href: "/clubs" },
  { label: "צור קשר — מועדונים", labelEn: "CLUB CONTACT", href: "/clubs/contact" },
  { label: "צור קשר — בתי ספר", labelEn: "SCHOOL CONTACT", href: "/schools#school-contact" },
  { label: "אודות", labelEn: "ABOUT", href: "/about" },
];

/** מסונן לפי המתגים ב-data/site.ts — מועדונים מוקפאים כרגע */
export const partnerNav: NavItem[] = allPartnerNav.filter(
  (item) => features.clubs || !item.href.startsWith("/clubs"),
);
