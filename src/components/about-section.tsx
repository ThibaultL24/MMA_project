// src/components/about-section.tsx
import Image from "next/image";

const PILLARS = [
  {
    title: "Se licencier",
    desc: "Obtenez votre licence FMMAF pour pratiquer le MMA en toute légalité. Loisir, amateur ou encadrant — une licence adaptée à votre pratique.",
    image: "/mma-licencier.png",
    objectPosition: "50% 75%",
  },
  {
    title: "Affilier son club",
    desc: "Rejoignez la FMMAF et bénéficiez du cadre fédéral : formations, réglementation, accès aux compétitions et à la MMA League.",
    image: "/mma-affilier.png",
    objectPosition: "50% 70%",
  },
  {
    title: "Se former",
    desc: "Formations encadrants, officiels, passages de grades. Le grade vert permet l'accès aux compétitions et aux formations juges.",
    image: "/mma-former.png",
    objectPosition: "50% 60%",
  },
];

export function AboutSection() {
  return (
    <section
      id="federation"
      className="relative py-24 border-y border-white/[0.08] overflow-hidden bg-black/85"
      suppressHydrationWarning
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-white text-center mb-4 uppercase" suppressHydrationWarning>
          La Fédération
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-12 shadow-[0_0_24px_rgba(0,255,156,0.14)]" />
        <p className="text-center text-fmmaf-text-soft text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-16">
          La FMMAF est l'organe interne de la Fédération Française de Boxe dédié au MMA.
          Découvrez le MMA, le projet FMMAF, nos actions et nos engagements : le MMA pour tous,
          MMA & Prévention, lutte contre le dopage.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {PILLARS.map((item) => (
            <div
              key={item.title}
              className="group card-neon glass-panel rounded-da-md overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-[220ms]"
                  style={{ objectPosition: item.objectPosition }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(to bottom, transparent 40%, rgba(11,11,11,0.9) 100%)",
                  }}
                  aria-hidden
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-wide text-fmmaf-accent mb-3 uppercase">
                  {item.title}
                </h3>
                <span className="block w-12 h-0.5 bg-fmmaf-accent mb-4" />
                <p className="text-fmmaf-text-soft text-base leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
