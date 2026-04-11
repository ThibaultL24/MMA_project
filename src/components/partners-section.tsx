// src/components/partners-section.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import type { DesignId } from "@/lib/design-constants";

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

function PartnerLogoMain({ partner }: { partner: (typeof PARTNERS)[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={partner.href}
      target={partner.href.startsWith("http") ? "_blank" : undefined}
      rel={partner.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center justify-center shrink-0 w-36 h-24 sm:w-40 sm:h-28 lg:w-44 lg:h-28 px-4 opacity-90 hover:opacity-100 transition-opacity duration-300"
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
        <span className="text-zinc-500 hover:text-fmmaf-accent text-sm font-medium text-center">
          {partner.shortName}
        </span>
      )}
    </a>
  );
}

function PartnerLogoV2({ partner }: { partner: (typeof PARTNERS)[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={partner.href}
      target={partner.href.startsWith("http") ? "_blank" : undefined}
      rel={partner.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center justify-center shrink-0 w-36 h-24 sm:w-40 sm:h-28 lg:w-44 lg:h-28 px-4 opacity-80 hover:opacity-100 transition-opacity duration-300"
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

function PartnerLogoV3({ partner }: { partner: (typeof PARTNERS)[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={partner.href}
      target={partner.href.startsWith("http") ? "_blank" : undefined}
      rel={partner.href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-center justify-center shrink-0 w-36 h-24 sm:w-40 sm:h-28 lg:w-44 lg:h-28 px-4 opacity-80 hover:opacity-100 hover:drop-fmmaf-partner transition-all duration-[220ms]"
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

function PartnersMain() {
  return (
    <section
      id="partenaires"
      className="py-24 bg-fmmaf-bg-card/50 border-t border-zinc-800/50"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-outline text-center mb-4 uppercase">
          Nos partenaires
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-16 shadow-fmmaf-accent-line" />
        <div className="flex min-w-0 items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-12 overflow-x-auto overscroll-x-contain touch-pan-x sm:overflow-visible pb-1 -mx-1 px-1 sm:mx-0 sm:px-0">
          {PARTNERS.map((partner) => (
            <PartnerLogoMain key={partner.name} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersV2() {
  return (
    <section
      id="partenaires"
      className="py-24 bg-fmmaf-bg-card/80 border-t border-zinc-300/80"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-zinc-900 text-center mb-4 uppercase">
          Nos partenaires
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-16 shadow-fmmaf-accent-line" />
        <div className="flex min-w-0 items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-12 overflow-x-auto overscroll-x-contain touch-pan-x sm:overflow-visible pb-1 -mx-1 px-1 sm:mx-0 sm:px-0">
          {PARTNERS.map((partner) => (
            <PartnerLogoV2 key={partner.name} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersV3() {
  return (
    <section
      id="partenaires"
      className="py-24 border-t border-white/[0.08]"
      suppressHydrationWarning
    >
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-white text-center mb-4 uppercase" suppressHydrationWarning>
          Nos partenaires
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-12 shadow-fmmaf-accent-line" />
        <div className="flex min-w-0 items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-12 overflow-x-auto overscroll-x-contain touch-pan-x sm:overflow-visible pb-1 -mx-1 px-1 sm:mx-0 sm:px-0">
          {PARTNERS.map((partner) => (
            <PartnerLogoV3 key={partner.name} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface PartnersSectionProps {
  design: DesignId;
}

export function PartnersSection({ design }: PartnersSectionProps) {
  if (design === "main") return <PartnersMain />;
  if (design === "v2") return <PartnersV2 />;
  return <PartnersV3 />;
}
