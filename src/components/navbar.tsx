// src/components/navbar.tsx
"use client";

import { useState } from "react";
import Image from "next/image";

const TOP_LINKS = [
  { href: "#", label: "Espace licencié" },
  { href: "#", label: "Espace clubs" },
];

const NAV_LINKS = [
  { href: "#federation", label: "La Fédération" },
  { href: "#partenaires", label: "Nos partenaires" },
  { href: "#events", label: "Événements" },
  { href: "#infos-mma", label: "Infos MMA" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/[0.08]"
      role="banner"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="hidden lg:flex justify-end gap-3 py-2" suppressHydrationWarning>
          {TOP_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => link.href === "#" && e.preventDefault()}
              className="px-4 py-1.5 text-sm text-fmmaf-text-soft border border-white/[0.16] rounded-full hover:border-fmmaf-accent hover:text-fmmaf-accent hover:shadow-[0_0_12px_rgba(0,255,156,0.28)] transition-all duration-[220ms]"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center justify-between gap-4 md:gap-6 lg:gap-8 min-h-16 sm:min-h-20 py-3 md:py-0">
          <a href="#hero" className="nav-logo-desktop flex items-center shrink-0 -mt-1 sm:-mt-2 -ml-8 sm:-ml-12 md:-ml-20 lg:-ml-28" aria-label="FMMAF Accueil">
            <Image
              src="/fmmaf-logo.png"
              alt="FMMAF - Fédération de MMA Français"
              width={240}
              height={144}
              className="object-contain object-center max-h-12 sm:max-h-16 lg:max-h-20 w-auto saturate-100"
              unoptimized
            />
          </a>
          <div className="hidden lg:flex items-center justify-end gap-6 xl:gap-8 shrink-0">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-fmmaf-text-soft hover:text-fmmaf-accent transition-colors duration-[220ms] text-sm font-medium tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="btn-secondary shrink-0 whitespace-nowrap text-sm font-bold px-4 py-2 rounded-da-sm"
            >
              Mon espace
            </a>
          </div>
          <button
            type="button"
            className="lg:hidden text-fmmaf-text-soft p-2 hover:text-fmmaf-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-white/[0.08]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-3 text-zinc-400 hover:text-fmmaf-accent transition-colors text-sm font-medium tracking-wide uppercase"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setIsOpen(false); }}
              className="block mt-2 py-3 text-fmmaf-accent font-bold"
            >
              Mon espace
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
