import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "מדיניות פרטיות",
  description: "איזה מידע נאסף באתר של BALLERZ, למה הוא משמש ואיך מבקשים לעיין בו או למחוק אותו.",
  alternates: { canonical: "/privacy" },
};

const parts = [
  {
    title: "איזה מידע נאסף",
    body: "רק מה שממלאים בטפסים באתר. בטופס של השבוע החינמי: שם השחקן או השחקנית, כיתה, מרכז מועדף וטלפון של הורה. נשמר גם מאיזה קישור או קמפיין הגעתם. אין חובה חוקית למסור את הפרטים, אבל בלעדיהם לא נוכל לחזור אליכם.",
  },
  {
    title: "למה הוא משמש",
    body: "כדי לחזור אליכם, לתאם אימון ולנהל את ההשתתפות. אנחנו לא מוכרים את הפרטים ולא מעבירים אותם למפרסמים.",
  },
  {
    title: "איפה הוא עובר",
    body: "הטופס פותח הודעת וואטסאפ עם הפרטים, והיא נשלחת אלינו רק אם לחצתם על שליחה. הפרטים נשלחים גם לשרת האתר. אנחנו משתמשים בספקי אחסון ותקשורת, ובהם Vercel ו-WhatsApp, והמידע עשוי להישמר בשרתים מחוץ לישראל.",
  },
  {
    title: "ילדים ובני נוער",
    body: "שחקנים מתחת לגיל 18 ממלאים את הטופס רק באישור הורה, ועם טלפון של הורה.",
  },
  {
    title: "מדידת פרסום",
    body: "בדף שמיועד להורים אנחנו עשויים להשתמש בפיקסל של מטא, ורק אחרי שאישרתם. הוא מודד כניסה לדף ושליחת טופס. אנחנו לא שולחים דרכו שם, טלפון או פרט אחר מהטופס. כדי לבטל את האישור, מוחקים את נתוני האתר בדפדפן.",
  },
  {
    title: "עיון, תיקון ומחיקה",
    body: "אפשר לבקש לראות את המידע שלכם או של ילדכם, לתקן אותו או למחוק אותו. כותבים לנו, ונטפל בבקשה.",
  },
];

export default function PrivacyPage() {
  return (
    <Section index="01" label="PRIVACY" meta="15.12.2026" tone="ink">
      <div className="max-w-[44rem] pt-16">
        <h1 className="display-he text-[2.35rem] lg:text-[3.75rem]">מדיניות פרטיות</h1>
        <p className="body-he mt-5 text-bone/80">
          האתר מופעל על ידי עמרי ליברטי, BALLERZ. עודכן ב-15 בדצמבר 2026.
        </p>
        {parts.map((p) => (
          <div key={p.title} className="mt-10">
            <h2 className="display-he text-[1.5rem]">{p.title}</h2>
            <p className="body-he mt-3 text-bone/80">{p.body}</p>
          </div>
        ))}
        <p className="body-he mt-10 text-bone/80">
          ליצירת קשר:{" "}
          <a href={`mailto:${site.contact.email}`} className="link-flare" dir="ltr">
            {site.contact.email}
          </a>{" "}
          או{" "}
          <a href={`https://wa.me/${site.contact.whatsapp}`} className="link-flare">
            וואטסאפ
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
