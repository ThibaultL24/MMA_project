// src/app/page.tsx
import { getDesign } from "@/lib/design";
import { OctagonHero } from "@/components/octagon-hero";
import { Navbar } from "@/components/navbar";
import { AboutSection } from "@/components/about-section";
import { EventsSection } from "@/components/events-section";
import { PartnersSection } from "@/components/partners-section";
import { InfosSection } from "@/components/infos-section";
import { Footer } from "@/components/footer";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import type { DesignId } from "@/lib/design-constants";

const OCTAGON_BG_FILTER: Record<DesignId, string> = {
  main: "drop-shadow(0 0 32px rgba(239, 65, 53, 0.35)) drop-shadow(0 0 64px rgba(239, 65, 53, 0.15))",
  v2: "drop-shadow(0 0 32px rgba(212, 160, 23, 0.35)) drop-shadow(0 0 64px rgba(212, 160, 23, 0.15))",
  v3: "drop-shadow(0 0 32px rgba(0,255,156,0.35)) drop-shadow(0 0 64px rgba(0,255,156,0.15))",
};

export default async function HomePage() {
  const design = await getDesign();

  return (
    <main className="relative min-h-screen w-full min-w-0 overflow-x-clip" suppressHydrationWarning>
      {design === "v3" && (
        <div
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: "url('/octagon-outline.svg')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "min(78vw, 720px)",
            opacity: 0.4,
            filter: OCTAGON_BG_FILTER[design],
          }}
          aria-hidden
        />
      )}
      <Navbar design={design} />
      <RevealOnScroll variant="fade" keepVisible>
        <OctagonHero design={design} />
      </RevealOnScroll>
      <RevealOnScroll variant="fade-up">
        <AboutSection design={design} />
      </RevealOnScroll>
      <RevealOnScroll variant="slide-left">
        <EventsSection design={design} />
      </RevealOnScroll>
      <RevealOnScroll variant="slide-right">
        <PartnersSection design={design} />
      </RevealOnScroll>
      <RevealOnScroll variant="scale">
        <InfosSection design={design} />
      </RevealOnScroll>
      <RevealOnScroll variant="fade-up" keepVisible>
        <Footer design={design} />
      </RevealOnScroll>
    </main>
  );
}
