/**
 * ההצעה: מה מקבלים בחברות
 * המחיר (380 ₪ לחודש ועוד 120 ₪ לאימון לחברים חדשים, הוחלט 2026-12-15) לא מוצג באתר, אלא בשיחה.
 * ---------------------------------------------------------------
 * ⚠️ מחירים לא מוצגים באתר במכוון. המחיר נמסר בשיחה אישית.
 * אם בעתיד תרצה להציג מחיר — להוסיף שדה כאן ולהציג אותו ב-Membership.tsx.
 */

export type OfferItem = {
  index: string;
  en: string;
  he: string;
  line: string;
};

export const offerStack: OfferItem[] = [
  {
    index: "01",
    en: "THE BALLERZ APP",
    he: "האפליקציה של BALLERZ",
    line: "התוכנית השבועית, המשימות מהמאמן, רישום זריקות ומבדקים. הכול במקום אחד.",
  },
  {
    index: "02",
    en: "PLAYER MAP + ENTRY ASSESSMENT",
    he: "Player Map ואבחון פתיחה",
    line: "איפה אתה היום, מה הפער, ומה הפוקוס הראשון.",
  },
  {
    index: "03",
    en: "WEEKLY PLAYER DEVELOPMENT SESSION",
    he: "אימון Player Development שבועי",
    line: "קבוצה קטנה, פוקוס אחד, הרבה נגיעות.",
  },
  {
    index: "04",
    en: "INDEPENDENT WORK PLAN",
    he: "תכנית עבודה עצמאית",
    line: "מה לעשות בין האימונים — כתוב, לא בעל פה.",
  },
  {
    index: "05",
    en: "WEEKLY TRACKING",
    he: "מעקב שבועי",
    line: "עבודה, נוכחות וביצוע — נמדדים ונראים.",
  },
  {
    index: "06",
    en: "MEASUREMENTS & PROGRESS REVIEW",
    he: "מדידות והערכת התקדמות",
    line: "נקודות בדיקה במהלך השנה, מול ה-Baseline.",
  },
  {
    index: "07",
    en: "MONTHLY TOURNAMENT",
    he: "טורניר חודשי",
    line: "תחרות קבועה מול שחקני BALLERZ. חלק מהחברות.",
  },
  {
    index: "08",
    en: "BALLERZ COMMUNITY",
    he: "קהילת BALLERZ",
    line: "קבוצה של שחקנים שהנורמה שלהם היא לעבוד.",
  },
  {
    index: "09",
    en: "20% OFF BALLERZ CAMPS",
    he: "20% הנחה על מחנות BALLERZ",
    line: "לכל חברי התכנית, לאורך כל השנה.",
  },
];

export const membership = {
  titleEn: "BALLERZ CLUB MEMBERSHIP",
  titleHe: "חברות במועדון",
  terms: "מנוי חודשי · אפליקציה וליווי",

  lead: "כל מה שעושים ב-BALLERZ עובר דרך המועדון. החברות כוללת את האפליקציה והליווי, והאימונים בקבוצה הקטנה נוספים עליה.",

  includes: [
    "האפליקציה של BALLERZ: תוכנית שבועית ומעקב",
    "אימון Player Development שבועי",
    "Player Map ואבחון פתיחה",
    "תכנית עבודה עצמאית",
    "מעקב שבועי",
    "מדידות והערכת התקדמות",
    "טורניר חודשי",
    "קהילת BALLERZ",
    "20% הנחה על מחנות BALLERZ",
  ],

  /** המחיר לא מוצג באתר — נמסר בשיחה */
  priceNote: "את המחיר והתנאים נעבור יחד בשיחה, אחרי שנבין מה מתאים לשחקן.",
  note: "אין תשלום באתר. משאירים פרטים, מדברים, ואז נרשמים.",
};

/** Add-on — מוצג רק אם enabled */
export const personalAddOn = {
  /** כבוי: אימונים ועבודה אישית לא משווקים (CLAUDE.md של Ballerz, PERSONAL.md) */
  enabled: false,
  titleEn: "BALLERZ PERSONAL",
  titleHe: "עבודה אישית",
  lead: "Add-on למי שרוצה ללכת צעד אחד קדימה.",
  items: [
    { en: "GAME VIDEO ANALYSIS", he: "ניתוח משחק בווידאו" },
    { en: "1-ON-1 CALL", he: "שיחה אישית" },
    { en: "CUSTOM PLAN", he: "תכנית מותאמת" },
    { en: "PERSONAL TRACKING", he: "מעקב אישי" },
  ],
  note: "הפרטים בשיחה.",
};
