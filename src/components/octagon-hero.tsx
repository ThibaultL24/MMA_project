// src/components/octagon-hero.tsx
import Image from "next/image";
import type { DesignId } from "@/lib/design-constants";

/** Coquille commune : hauteur viewport mobile (dvh) + flex centré */
const heroSectionClass =
  "relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden";

/** Zone titre : mêmes gouttières et retrait haut sur les trois maquettes */
const heroContentClass =
  "relative z-20 w-full min-w-0 max-w-[min(100%,72rem)] mx-auto text-center px-safe-page sm:px-6 lg:px-8 pt-16 sm:pt-20";

/** Calque image plein écran (responsive géré par object-* sur chaque design) */
const heroImageLayerClass = "absolute inset-0 z-0 select-none pointer-events-none";

function HeroMain() {
  return (
    <section
      id="hero"
      className={heroSectionClass}
      aria-label="Bannière principale"
      suppressHydrationWarning
    >
      <div
        className="absolute inset-0 z-10"
        suppressHydrationWarning
        style={{
          background:
            "linear-gradient(to bottom, rgba(24,24,27,0.65), transparent 30%, transparent 70%, rgba(24,24,27,0.65))",
        }}
      />
      <div className={heroImageLayerClass}>
        <Image
          src="/octagon-hero.png"
          alt="Octogone de MMA illuminé par des projecteurs dans l'obscurité"
          fill
          className="object-cover object-[center_38%] brightness-[0.7] sm:object-[center_35%] lg:object-center"
          priority
          quality={90}
          sizes="100vw"
        />
      </div>
      <div className={heroContentClass} suppressHydrationWarning>
        <h1 className="font-hero font-extrabold tracking-[0.12em] uppercase">
          <span className="block text-4xl sm:text-5xl lg:text-6xl text-outline mb-2">
            Rejoignez le MMA
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-9xl">
            <span className="text-[#0055a4] text-outline-colored">made</span>
            <span className="text-white mx-2 sm:mx-5 text-outline-colored">in</span>
            <span className="text-[#ef4135] text-outline-colored">France</span>
          </span>
        </h1>
        <p className="mt-6 sm:mt-8 font-hero text-white text-lg sm:text-xl lg:text-2xl font-semibold tracking-wide max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          FMMAF — Le MMA en France. UFC France Paris
        </p>
      </div>
    </section>
  );
}

const HERO_IMAGE_V2 = "/hero-gants.png";

function HeroV2() {
  return (
    <section
      id="hero"
      className={heroSectionClass}
      aria-label="Bannière principale"
      suppressHydrationWarning
    >
      <div
        className="absolute inset-0 z-10"
        suppressHydrationWarning
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 25%, transparent 70%, rgba(138,138,133,0.85))",
        }}
      />
      <div className={heroImageLayerClass}>
        <Image
          src={HERO_IMAGE_V2}
          alt="Deux poings en gants MMA — l'intensité du combat"
          fill
          className="object-cover object-[50%_36%] brightness-[0.85] sm:object-[50%_32%] md:object-[50%_28%] lg:object-[50%_24%]"
          priority
          quality={90}
          sizes="100vw"
        />
      </div>
      <div className={heroContentClass} suppressHydrationWarning>
        <h1 className="font-hero-v2 font-bold uppercase">
          <span className="block text-3xl sm:text-5xl lg:text-6xl text-outline mb-2 tracking-[0.06em]">
            Rejoignez le MMA
          </span>
          <span className="mt-1 flex flex-wrap items-baseline justify-center gap-x-1 sm:gap-x-1.5 text-4xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.02] tracking-[-0.02em]">
            <span className="text-white text-outline-colored">made</span>
            <span className="text-fmmaf-accent text-outline-colored">in</span>
            <span className="text-white text-outline-colored">France</span>
          </span>
        </h1>
        <p className="mt-6 sm:mt-8 font-hero-v2 text-white text-lg sm:text-xl lg:text-2xl font-semibold tracking-wide max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          FMMAF — Le MMA en France
        </p>
      </div>
    </section>
  );
}

function HeroV3() {
  return (
    <section
      id="hero"
      className={heroSectionClass}
      aria-label="Bannière principale"
      suppressHydrationWarning
    >
      <div
        className="absolute inset-0 z-10"
        suppressHydrationWarning
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,11,11,0.7), transparent 30%, transparent 100%)",
        }}
      />
      <div className={heroImageLayerClass}>
        <Image
          src="/hero-belt.png"
          alt="Champion MMA levant la ceinture — made in France"
          fill
          className="object-cover object-[50%_22%] opacity-40 sm:object-[50%_12%] md:object-[50%_4%] lg:object-top"
          priority
          quality={90}
          sizes="100vw"
        />
      </div>
      <div className={heroContentClass} suppressHydrationWarning>
        <h1 className="font-cinema tracking-[0.02em] uppercase leading-[0.9]" suppressHydrationWarning>
          <span className="block text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-white mb-2">
            Rejoignez le
          </span>
          <span className="block text-6xl sm:text-8xl lg:text-9xl xl:text-[10rem] text-fmmaf-accent text-glow mb-2">
            MMA
          </span>
          <span className="block text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-white">
            made in France
          </span>
        </h1>
        <p className="mt-8 sm:mt-10 font-hero text-white/95 text-base sm:text-xl lg:text-2xl font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase max-w-2xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          FMMAF — Le MMA en France
        </p>
      </div>
      <p className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-4 sm:left-6 z-20 max-w-[calc(100%-2rem)] font-body text-fmmaf-text-muted text-xs sm:text-sm tracking-wide">
        Organe interne de la FF Boxe
      </p>
    </section>
  );
}

interface OctagonHeroProps {
  design: DesignId;
}

export function OctagonHero({ design }: OctagonHeroProps) {
  if (design === "main") return <HeroMain />;
  if (design === "v2") return <HeroV2 />;
  return <HeroV3 />;
}
