// src/components/octagon-hero.tsx
import Image from "next/image";

const HERO_IMAGE = "/hero-gants.png";

export function OctagonHero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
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
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt="Deux poings en gants MMA — l'intensité du combat"
          fill
          className="object-cover object-[50%_30%] brightness-[0.85]"
          priority
          quality={90}
          sizes="100vw"
        />
      </div>
      <div className="relative z-20 text-center px-4 pt-20" suppressHydrationWarning>
        <h1 className="font-hero font-extrabold tracking-[0.12em] uppercase">
          <span className="block text-4xl sm:text-5xl lg:text-6xl text-outline mb-2">
            Rejoignez le MMA
          </span>
          <span className="block text-6xl sm:text-7xl lg:text-9xl">
            <span className="text-white mx-3 sm:mx-5 text-outline-colored">made</span>
            <span className="text-fmmaf-accent mx-3 sm:mx-5 text-outline-colored">in</span>
            <span className="text-white mx-3 sm:mx-5 text-outline-colored">France</span>
          </span>
        </h1>
        <p className="mt-8 font-hero text-white text-xl sm:text-2xl font-semibold tracking-wide max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          FMMAF — Le MMA en France
        </p>
      </div>
    </section>
  );
}
