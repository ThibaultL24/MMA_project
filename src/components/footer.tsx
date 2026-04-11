// src/components/footer.tsx
"use client";

import type { DesignId } from "@/lib/design-constants";

const FOOTER_LINKS = [
  {
    title: "La Fédération",
    links: [
      { label: "Le projet FMMAF", href: "#" },
      { label: "Nos actions", href: "#" },
      { label: "Le MMA pour tous", href: "#" },
      { label: "MMA & Prévention", href: "#" },
      { label: "Presse", href: "#" },
      { label: "Actualités", href: "#" },
    ],
  },
  {
    title: "Rejoignez-nous",
    links: [
      { label: "Affilier son club", href: "#" },
      { label: "Se licencier", href: "#" },
      { label: "Se former", href: "#" },
      { label: "Les grades", href: "#" },
    ],
  },
  {
    title: "Événements",
    links: [
      { label: "Calendrier fédéral", href: "#" },
      { label: "MMA League", href: "#" },
      { label: "Organiser un événement", href: "#" },
      { label: "Réglementation sportive", href: "#" },
      { label: "Documents médicaux", href: "#" },
    ],
  },
];

const FOOTER_SHELL: Record<DesignId, string> = {
  main: "relative z-10 bg-[#141417] text-zinc-500 border-t border-zinc-800/50",
  v2: "relative z-10 bg-[#0b0b0b] text-zinc-500 border-t border-zinc-800/50",
  v3: "relative z-10 bg-black text-fmmaf-text-soft border-t border-white/[0.08]",
};

const FOOTER_HEADING: Record<DesignId, string> = {
  main: "font-display font-bold text-zinc-300 tracking-wide mb-3 uppercase text-sm",
  v2: "font-display font-bold text-zinc-300 tracking-wide mb-3 uppercase text-sm",
  v3: "font-display font-bold text-white tracking-wide mb-3 uppercase text-sm",
};

interface FooterProps {
  design: DesignId;
}

export function Footer({ design }: FooterProps) {
  const shell = FOOTER_SHELL[design];
  const heading = FOOTER_HEADING[design];
  const linkHover = "text-sm hover:text-fmmaf-accent transition-colors inline-block";
  const bottomBorder =
    design === "v3" ? "border-white/[0.08]" : "border-zinc-800/50";

  return (
    <footer className={shell} suppressHydrationWarning>
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 mb-6 md:items-start">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className="flex flex-col">
              <h3 className={heading}>
                {col.title}
              </h3>
              <ul className="space-y-1.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => link.href === "#" && e.preventDefault()}
                      className={linkHover}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col">
            <h3 className={heading}>
              Liens
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#partenaires" className={linkHover}>
                  Nos partenaires
                </a>
              </li>
              <li>
                <a href="#infos-mma" className={linkHover}>
                  Infos MMA
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={`pt-6 border-t ${bottomBorder} text-center`}>
          <p className="text-sm">© 2025 French MMA Fédération</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-2 max-w-full">
            <a href="#" onClick={(e) => e.preventDefault()} className={`${linkHover} max-w-[min(100%,20rem)] text-center break-words`}>
              Mentions légales
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className={`${linkHover} max-w-[min(100%,22rem)] text-center break-words`}>
              Politique de confidentialité des données
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
