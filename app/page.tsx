import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Centers from "@/components/sections/Centers";
import WhatIsBallerz from "@/components/home/WhatIsBallerz";
import PlayerPath from "@/components/home/PlayerPath";
import WhatYouGet from "@/components/home/WhatYouGet";
import Community from "@/components/home/Community";
import Parents from "@/components/home/Parents";
import Membership from "@/components/home/Membership";
import Proof from "@/components/home/Proof";
import Faq from "@/components/sections/Faq";
import FounderStrip from "@/components/home/FounderStrip";
import AuthorityStrip from "@/components/home/AuthorityStrip";
import AppShowcase from "@/components/sections/AppShowcase";
import FinalCta from "@/components/sections/FinalCta";
import OtherWorlds from "@/components/sections/OtherWorlds";
import Ticker from "@/components/ui/Ticker";
import { site } from "@/data/site";
import { centers } from "@/data/centers";
import { faq } from "@/data/faq";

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

const tickerB = [
  "BENCH",
  "ROTATION",
  "6TH MAN",
  "STARTER",
  "LEADER",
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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 01 */} <Hero />
      <AuthorityStrip />
      <Ticker items={tickerA} tone="flare" />
      {/* 02 */} <WhatIsBallerz index="02" />
      {/* 03 */} <PlayerPath index="03" />
      {/* 04 */} <AppShowcase index="04" />
      {/* 05 */} <Proof index="05" />
      {/* 06 */} <FounderStrip index="06" />
      {/* 07 */} <Parents index="07" />
      {/* 08 */} <WhatYouGet index="08" />
      {/* 09 */} <Membership index="09" />
      {/* 10 */} <Community index="10" />
      {/* 11 */} <Centers index="11" />
      {/* 12 */} <Faq index="12" />
      <Ticker items={tickerB} tone="ink" reverse />
      <FinalCta />
      <OtherWorlds />
    </>
  );
}
