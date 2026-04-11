// src/components/navbar.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import type { DesignId } from "@/lib/design-constants";

/** Logo : marges négatives latérales seulement xl+ (évite le rognage iPad 1024–1279px) */
const logoLinkClass =
  "nav-logo-desktop flex min-w-0 flex-1 items-center justify-start md:max-w-none md:flex-none md:shrink-0 -mt-1 sm:-mt-2 ml-0 xl:-ml-14 2xl:-ml-24";

const logoImgClass =
  "object-contain object-left max-h-10 w-auto max-w-full sm:max-h-12 md:max-h-14 lg:max-h-[3.75rem] xl:max-h-20";

const mobileMenuBtnClass =
  "lg:hidden shrink-0 flex h-11 w-11 items-center justify-center rounded-md p-0";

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

function NavbarMain() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 overflow-visible bg-[var(--color-bg)]/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm border-b border-zinc-800/50"
      role="banner"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] min-[400px]:px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="hidden lg:flex justify-end gap-3 py-2" suppressHydrationWarning>
          {TOP_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-1.5 text-sm text-zinc-400 border border-zinc-600 rounded-full hover:border-fmmaf-accent/50 hover:text-fmmaf-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex min-h-[3.5rem] items-center justify-between gap-2 overflow-visible sm:min-h-20 sm:gap-4 md:gap-6 lg:min-h-[4.25rem] lg:gap-8 lg:py-1 xl:min-h-20 xl:py-0 py-2 sm:py-3 md:py-0">
          <a href="#hero" className={logoLinkClass} aria-label="FMMAF Accueil">
            <Image
              src="/fmmaf-logo.png"
              alt="FMMAF - Fédération de MMA Français"
              width={240}
              height={144}
              className={`${logoImgClass} saturate-100`}
              unoptimized
            />
          </a>
          <div className="hidden lg:flex items-center justify-end gap-6 xl:gap-8 shrink-0">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-zinc-400 hover:text-fmmaf-accent transition-colors text-sm font-medium tracking-wide uppercase"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              className="shrink-0 whitespace-nowrap text-sm font-bold text-fmmaf-bg bg-fmmaf-accent px-4 py-2 rounded hover:bg-fmmaf-accent-hover transition-colors"
            >
              Mon espace
            </a>
          </div>
          <button
            type="button"
            className={`${mobileMenuBtnClass} text-zinc-400 hover:text-fmmaf-accent transition-colors`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-zinc-800/50">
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
              className="block mt-2 py-3 text-fmmaf-accent font-bold"
              onClick={() => setIsOpen(false)}
            >
              Mon espace
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

function NavbarV2() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 overflow-visible bg-[#0b0b0b]/95 pt-[env(safe-area-inset-top)] backdrop-blur-sm border-b border-zinc-800/50"
      role="banner"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] min-[400px]:px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="hidden lg:flex justify-end gap-3 py-2" suppressHydrationWarning>
          {TOP_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => link.href === "#" && e.preventDefault()}
              className="rounded-full border border-zinc-600 px-4 py-1.5 text-sm text-zinc-400 transition-colors hover:border-fmmaf-accent/50 hover:text-fmmaf-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex min-h-[3.5rem] items-center justify-between gap-2 overflow-visible sm:min-h-20 sm:gap-4 md:gap-6 lg:min-h-[4.25rem] lg:gap-8 lg:py-1 xl:min-h-20 xl:py-0 py-2 sm:py-3 md:py-0">
          <a href="#hero" className={logoLinkClass} aria-label="FMMAF Accueil">
            <Image
              src="/fmmaf-logo.png"
              alt="FMMAF - Fédération de MMA Français"
              width={240}
              height={144}
              className={`${logoImgClass} saturate-100`}
              unoptimized
            />
          </a>
          <div className="hidden lg:flex items-center justify-end gap-6 xl:gap-8 shrink-0">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full border-2 border-transparent px-2 py-1 text-sm font-medium uppercase tracking-wide text-zinc-400 transition-colors hover:border-fmmaf-accent/40 hover:text-fmmaf-accent"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="shrink-0 whitespace-nowrap rounded px-4 py-2 text-sm font-bold text-[#0b0b0b] transition-colors bg-fmmaf-accent hover:bg-fmmaf-accent-hover"
            >
              Mon espace
            </a>
          </div>
          <button
            type="button"
            className={`${mobileMenuBtnClass} text-zinc-400 hover:text-fmmaf-accent transition-colors`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-zinc-800/50">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="mx-1 block rounded-lg border-2 border-transparent py-3 text-sm font-medium uppercase tracking-wide text-zinc-400 transition-colors hover:border-fmmaf-accent/30 hover:text-fmmaf-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setIsOpen(false); }}
              className="mx-1 mt-2 inline-block rounded px-4 py-2 font-bold text-[#0b0b0b] bg-fmmaf-accent hover:bg-fmmaf-accent-hover transition-colors"
            >
              Mon espace
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

function NavbarV3() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 overflow-visible bg-black pt-[env(safe-area-inset-top)] border-b border-white/[0.08]"
      role="banner"
      suppressHydrationWarning
    >
      <div className="max-w-7xl mx-auto pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] min-[400px]:px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="hidden lg:flex justify-end gap-3 py-2" suppressHydrationWarning>
          {TOP_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => link.href === "#" && e.preventDefault()}
              className="px-4 py-1.5 text-sm text-fmmaf-text-soft border border-white/[0.16] rounded-full hover:border-fmmaf-accent hover:text-fmmaf-accent shadow-fmmaf-accent-nav transition-all duration-[220ms]"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex min-h-[3.5rem] items-center justify-between gap-2 overflow-visible sm:min-h-20 sm:gap-4 md:gap-6 lg:min-h-[4.25rem] lg:gap-8 lg:py-1 xl:min-h-20 xl:py-0 py-2 sm:py-3 md:py-0">
          <a href="#hero" className={logoLinkClass} aria-label="FMMAF Accueil">
            <Image
              src="/fmmaf-logo.png"
              alt="FMMAF - Fédération de MMA Français"
              width={240}
              height={144}
              className={`${logoImgClass} saturate-100`}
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
            className={`${mobileMenuBtnClass} text-fmmaf-text-soft hover:text-fmmaf-accent transition-colors`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
          >
            <svg className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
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

interface NavbarProps {
  design: DesignId;
}

export function Navbar({ design }: NavbarProps) {
  if (design === "main") return <NavbarMain />;
  if (design === "v2") return <NavbarV2 />;
  return <NavbarV3 />;
}
