import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import WhatIsBallerz from "@/components/home/WhatIsBallerz";
import PlayerPath from "@/components/home/PlayerPath";
import Proof from "@/components/home/Proof";
import FounderStrip from "@/components/home/FounderStrip";
import AuthorityStrip from "@/components/home/AuthorityStrip";
import WeeklyNumbers from "@/components/home/WeeklyNumbers";
import AppShowcase from "@/components/sections/AppShowcase";
import FinalCta from "@/components/sections/FinalCta";
import OtherWorlds from "@/components/sections/OtherWorlds";
import Ticker from "@/components/ui/Ticker";
import { cta, site } from "@/data/site";
import { centers } from "@/data/centers";

export const metadata: Metadata = {
  title: "BALLERZ — אקדמיית כדורסל ופיתוח שחקנים | מודיעין וירושלים",
  description:
    "מועדון לפיתוח שחקני כדורסל מכיתה ה׳ ומעלה במודיעין ובירושלים. שיחת אפיון, תוכנית אישית באפליקציה, אימון בקבוצה קטנה ומדידה מול נקודת הפתיחה.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "BALLERZ: דקות לא מקבלים. דקות מרוויחים.",
    description:
      "מועדון לפיתוח שחקני כדורסל מכיתה ה׳ ומעלה. שיחת אפיון, תוכנית אישית באפליקציה, אימון בקבוצה קטנה ומדידה. מודיעין וירושלים.",
    url: site.url,
  },
};

const tickerA = [
  "EARN THE MINUTES",
  "KNOW WHAT TO WORK ON",
  "PLAYER DEVELOPMENT",
  "DO THE WORK",
  "BUILD YOUR GAME",
];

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
        דף הבית הוא דלת: מי אנחנו, למה לסמוך עלינו, ופעולה אחת (השארת פרטים).
        הפירוט המלא (חברות, מרכזים, שאלות) יושב ב-/parents. החלטה מ-2026-12-21.
      */}
      {/* 01 */} <Hero />
      <AuthorityStrip />
      <Ticker items={tickerA} tone="flare" />
      {/* 02 */} <WhatIsBallerz index="02" />
      {/* 03 */} <PlayerPath index="03" />
      {/* 04 */} <AppShowcase index="04" />
      <WeeklyNumbers />
      {/* 05 */} <Proof index="05" />
      {/* 06 */} <FounderStrip index="06" />
      <FinalCta freeWeek={cta.freeWeek.href} />
      <OtherWorlds />
    </>
  );
}
