// src/components/footer.tsx
"use client";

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

export function Footer() {
  return (
    <footer className="relative z-10 bg-black text-fmmaf-text-soft border-t border-white/[0.08]" suppressHydrationWarning>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 mb-6 md:items-start">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className="flex flex-col">
              <h3 className="font-display font-bold text-white tracking-wide mb-3 uppercase text-sm">
                {col.title}
              </h3>
              <ul className="space-y-1.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => link.href === "#" && e.preventDefault()}
                      className="text-sm hover:text-fmmaf-accent transition-colors inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col">
            <h3 className="font-display font-bold text-white tracking-wide mb-3 uppercase text-sm">
              Liens
            </h3>
            <ul className="space-y-2.5">
              <li>
                <a href="#partenaires" className="text-sm hover:text-fmmaf-accent transition-colors inline-block">
                  Nos partenaires
                </a>
              </li>
              <li>
                <a href="#infos-mma" className="text-sm hover:text-fmmaf-accent transition-colors inline-block">
                  Infos MMA
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-white/[0.08] text-center">
          <p className="text-sm">© 2025 French MMA Fédération</p>
          <div className="flex flex-wrap justify-center gap-6 mt-2">
            <a href="#" onClick={(e) => e.preventDefault()} className="text-sm hover:text-fmmaf-accent transition-colors">
              Mentions légales
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-sm hover:text-fmmaf-accent transition-colors">
              Politique de confidentialité des données
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
