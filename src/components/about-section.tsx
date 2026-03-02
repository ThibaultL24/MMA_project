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
      className="py-24 bg-fmmaf-bg-card/50 border-y border-zinc-800/50"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-outline text-center mb-4 uppercase">
          La Fédération
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-16" />
        <p className="text-center text-zinc-400 max-w-2xl mx-auto mb-16">
          La FMMAF est l'organe interne de la Fédération Française de Boxe dédié au MMA.
          Découvrez le MMA, le projet FMMAF, nos actions et nos engagements : le MMA pour tous,
          MMA & Prévention, lutte contre le dopage.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {PILLARS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg bg-fmmaf-bg-card border border-zinc-800 hover:border-fmmaf-accent/40 hover:shadow-lg hover:shadow-fmmaf-accent/5 transition-all duration-200 overflow-hidden"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  style={{ objectPosition: item.objectPosition }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "linear-gradient(to bottom, rgba(31,31,35,0.95) 0%, rgba(31,31,35,0.5) 20%, transparent 45%)",
                  }}
                  aria-hidden
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold tracking-wide text-fmmaf-accent mb-3 uppercase">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
