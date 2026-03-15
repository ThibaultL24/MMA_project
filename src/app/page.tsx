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
    <main className="relative min-h-screen" suppressHydrationWarning>
      {/* Octogone fixe — reste en arrière-plan au scroll */}
      <div
        className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "url('/octagon-outline.svg')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "min(90vw, 800px)",
          filter: "drop-shadow(0 0 24px rgba(0,255,156,0.14))",
        }}
        aria-hidden
      />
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
