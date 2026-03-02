// src/app/page.tsx
import { OctagonHero } from "@/components/octagon-hero";
import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/components/about-section";
import { EventsSection } from "@/components/events-section";
import { PartnersSection } from "@/components/partners-section";
import { InfosSection } from "@/components/infos-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen" suppressHydrationWarning>
      <Navbar />
      <OctagonHero />
      <AboutSection />
      <EventsSection />
      <PartnersSection />
      <InfosSection />
      <Footer />
    </main>
  );
}
