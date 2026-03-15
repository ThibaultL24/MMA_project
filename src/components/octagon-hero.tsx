// src/components/octagon-hero.tsx
import Image from "next/image";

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
            "linear-gradient(to bottom, rgba(11,11,11,0.7), transparent 30%, transparent 70%, rgba(11,11,11,0.9))",
        }}
      />
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-gants.png"
          alt="Gants de MMA — l'intensité du combat"
          fill
          className="object-cover opacity-40"
          style={{ objectPosition: "50% 15%" }}
          priority
          quality={90}
          sizes="100vw"
        />
      </div>
      <div className="relative z-20 text-center px-4 pt-20" suppressHydrationWarning>
        <h1 className="font-cinema tracking-[0.02em] uppercase leading-[0.9]" suppressHydrationWarning>
          <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white mb-2">
            Rejoignez le
          </span>
          <span className="block text-7xl sm:text-8xl lg:text-9xl xl:text-[10rem] text-fmmaf-accent text-glow mb-2">
            MMA
          </span>
          <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white">
            made in France
          </span>
        </h1>
        <p className="mt-10 font-hero text-white/95 text-lg sm:text-xl lg:text-2xl font-semibold tracking-[0.2em] uppercase max-w-2xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          FMMAF — Le MMA en France
        </p>
      </div>
      <p className="absolute bottom-6 left-4 sm:left-6 z-20 font-body text-fmmaf-text-muted text-sm tracking-wide">
        Organe interne de la FF Boxe
      </p>
    </section>
  );
}
