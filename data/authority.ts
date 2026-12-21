/**
 * AUTHORITY — מי עומד מאחורי השיטה
 * ---------------------------------------------------------------
 * הפס שמופיע מיד אחרי ה-Hero ובעמוד ההורים.
 * המקור לכל נתון: ~/Projects/Ballerz/CLAUDE.md, סעיף "הוכחות" ו"מי אני".
 *
 * כל השורות אושרו על ידי עמרי ב-2026-12-21. שורה חדשה נכנסת רק עם אישור שלו (verified: true).
 * שורה עם verified: false לא מוצגת באתר בכלל.
 * הנתונים מצטברים מאז 2022, לא תמונת מצב של העונה הנוכחית.
 */

export type AuthorityItem = {
  id: string;
  /** המספר או המילה הגדולה */
  value: string;
  /** שורת הסבר בעברית */
  he: string;
  en: string;
  verified: boolean;
};

export const authority: AuthorityItem[] = [
  {
    id: "players",
    value: "~200",
    he: "שחקנים ושחקניות שעבדו איתנו לאורך השנים",
    en: "PLAYERS DEVELOPED",
    verified: true,
  },
  {
    id: "pro",
    value: "PRO",
    he: "עבודה אישית עם שחקני נבחרת ישראל, שחקני ליגת העל ושחקן יורוליג",
    en: "ISRAEL NT · PREMIER LEAGUE · EUROLEAGUE",
    verified: true,
  },
  {
    id: "senior",
    value: "SENIOR",
    he: "עבר באימון קבוצות בוגרים",
    en: "SENIOR TEAM COACHING",
    verified: true,
  },
  {
    id: "camps",
    value: "~10",
    he: "מחנות אימון בחופשות, לקליעה ולסיומות",
    en: "SHOOTER'S PLAY LAB · FINISH LAB",
    verified: true,
  },
];

export const authorityPublished = authority.filter((a) => a.verified);
