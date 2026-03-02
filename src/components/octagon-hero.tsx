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
            "linear-gradient(to bottom, rgba(24,24,27,0.65), transparent 30%, transparent 70%, rgba(24,24,27,0.65))",
        }}
      />
      <div className="absolute inset-0 z-0">
        <Image
          src="/octagon-hero.png"
          alt="Octogone de MMA illuminé par des projecteurs dans l'obscurité"
          fill
          className="object-cover brightness-[0.7]"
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
            <span className="text-[#0055a4] text-outline-colored">made</span>
            <span className="text-white mx-3 sm:mx-5 text-outline-colored">in</span>
            <span className="text-[#ef4135] text-outline-colored">France</span>
          </span>
        </h1>
        <p className="mt-8 font-hero text-white text-xl sm:text-2xl font-semibold tracking-wide max-w-2xl mx-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          FMMAF — Le MMA en France. UFC France Paris
        </p>
      </div>
    </section>
  );
}
