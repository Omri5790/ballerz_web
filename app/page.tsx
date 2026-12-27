import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AuthorityStrip from "@/components/home/AuthorityStrip";
import Pains from "@/components/home/Pains";
import TrialSteps from "@/components/home/TrialSteps";
import ClubWeek from "@/components/home/ClubWeek";
import WeeklyNumbers from "@/components/home/WeeklyNumbers";
import Proof from "@/components/home/Proof";
import FounderStrip from "@/components/home/FounderStrip";
import Faq from "@/components/sections/Faq";
import TrialForm from "@/components/sections/TrialForm";
import StickyCta from "@/components/landing/StickyCta";
import { cta, site } from "@/data/site";
import { centers } from "@/data/centers";

export const metadata: Metadata = {
  title: "BALLERZ — אקדמיית כדורסל ופיתוח שחקנים | מודיעין וירושלים",
  description:
    "מועדון לפיתוח שחקני כדורסל מכיתה ה׳ ומעלה במודיעין ובירושלים. מתחילים באימון ניסיון: אימון עם הקבוצה, ואחריו אומרים לכם על מה לעבוד קודם.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "BALLERZ: דקות לא מקבלים. דקות מרוויחים.",
    description:
      "מועדון לפיתוח שחקני כדורסל מכיתה ה׳ ומעלה. שיחת אפיון, תוכנית אישית באפליקציה, אימון בקבוצה קטנה ומדידה. מודיעין וירושלים.",
    url: site.url,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  name: site.name,
  alternateName: "בולרז",
  url: site.url,
  description: site.description,
  sport: "Basketball",
  areaServed: centers.map((c) => c.city),
  email: site.contact.email || undefined,
  sameAs: [site.social.instagram].filter(Boolean),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/*
        סדר הדף (2026-12-27): הכאב, ההצעה, מה מקבלים, למה לסמוך, שאלות, טופס.
        פעולה אחת בכל הדף: תיאום אימון ניסיון. הפירוט המלא יושב ב-/parents.
      */}
      <Hero />
      <AuthorityStrip />
      <Pains />
      <TrialSteps />
      <ClubWeek />
      <WeeklyNumbers />
      <Proof />
      <FounderStrip />
      <Faq ids={["age", "already-training", "minutes", "price"]} more="/parents#faq" />
      <TrialForm />
      <StickyCta label={cta.trial.label} href="#trial" untilForm />
    </>
  );
}
