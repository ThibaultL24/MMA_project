// src/components/partners-section.tsx
"use client";

import Image from "next/image";
import { useState } from "react";

const PARTNERS = [
  {
    name: "Ministère des Sports et des Jeux Olympiques et Paralympiques",
    shortName: "Ministère des Sports",
    href: "https://www.sports.gouv.fr/",
    logo: "/partners/ministere-sports.png",
  },
  {
    name: "Agence Nationale du Sport",
    shortName: "ANS",
    href: "https://www.agence-nationale-du-sport.fr/",
    logo: "/partners/agence-sport.png",
    scale: 1.25,
  },
  {
    name: "Région Île-de-France",
    shortName: "Île-de-France",
    href: "https://www.iledefrance.fr/",
    logo: "/partners/region-idf.png",
  },
  {
    name: "BAR TACK MMA",
    shortName: "BAR TACK",
    href: "#",
    logo: "/partners/bar-tack.png",
  },
  {
    name: "Formation Cutmen Nationale",
    shortName: "FCN",
    href: "#",
    logo: "/partners/fcn.png",
  },
  {
    name: "RMC SPORT",
    shortName: "RMC SPORT",
    href: "https://rmc.fm/",
    logo: "/partners/rmc-sport.png",
  },
];

function PartnerLogo({ partner }: { partner: (typeof PARTNERS)[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={partner.href}
      target={partner.href.startsWith("http") ? "_blank" : undefined}
      rel={partner.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center justify-center shrink-0 w-36 h-24 sm:w-40 sm:h-28 lg:w-44 lg:h-28 px-4 opacity-80 hover:opacity-100 hover:drop-shadow-[0_0_24px_rgba(0,255,156,0.14)] transition-all duration-[220ms]"
      title={partner.name}
    >
      {!imgError ? (
        <div className="relative w-36 h-24 sm:w-40 sm:h-28 lg:w-44 lg:h-28">
          <Image
            src={partner.logo}
            alt={partner.name}
            fill
            className="object-contain"
            style={"scale" in partner && partner.scale ? { transform: `scale(${partner.scale})` } : undefined}
            sizes="200px"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <span className="text-fmmaf-text-muted hover:text-fmmaf-accent text-sm font-medium text-center transition-colors">
          {partner.shortName}
        </span>
      )}
    </a>
  );
}

export function PartnersSection() {
  return (
    <section
      id="partenaires"
      className="py-24 border-t border-white/[0.08] bg-fmmaf-bg"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-white text-center mb-4 uppercase" suppressHydrationWarning>
          Nos partenaires
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-12 shadow-[0_0_24px_rgba(0,255,156,0.14)]" />
        <div className="flex items-center justify-center gap-8 sm:gap-10 lg:gap-12 overflow-x-auto sm:overflow-visible">
          {PARTNERS.map((partner) => (
            <PartnerLogo key={partner.name} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}
