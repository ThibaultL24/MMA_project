// src/components/events-section.tsx
"use client";

import { useState } from "react";

const EVENTS = [
  {
    id: "1",
    date: "1 mars",
    title: "Passage de grades : session Pays de la Loire",
    location: "Maulévrier, 49360",
    type: "grades",
  },
  {
    id: "2",
    date: "1 mars",
    title: "Passage de grades : session Hauts de France",
    location: "Tourcoing, 59200",
    type: "grades",
  },
  {
    id: "3",
    date: "15 mars",
    title: "Passage de grades : session Occitanie Est",
    location: "Gigean, 34770",
    type: "grades",
  },
  {
    id: "4",
    date: "28-29 mars",
    title: "Tournois MMA Fraternité Police",
    location: "Clichy Hall, Clichy",
    type: "league",
  },
  {
    id: "5",
    date: "28-29 mars",
    title: "MMA League JUNIOR 08 : Auxerre",
    location: "Auxerre",
    type: "league",
  },
  {
    id: "6",
    date: "4-5 avril",
    title: "MMA League 24 : Toulouse",
    location: "Toulouse",
    type: "league",
  },
];

function EventDetail() {
  return (
    <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-4 text-fmmaf-text-soft text-base leading-relaxed">
      <h4 className="font-display text-fmmaf-accent text-base font-bold tracking-wide uppercase">
        Détails
      </h4>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
        laboris.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in
        reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-fmmaf-text-muted">
        <span>📅 Date : Lorem ipsum dolor sit amet</span>
        <span>📍 Lieu : Lorem ipsum, 12345</span>
      </div>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident, sunt in culpa
        qui officia deserunt mollit anim id est laborum.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in
        reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Ut enim ad
        minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
        labore et dolore magna aliqua. Plus de détails à venir très bientôt.
      </p>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className="btn-primary inline-block mt-4 px-6 py-2.5 font-bold text-sm uppercase rounded-da-sm"
      >
        Inscription →
      </a>
    </div>
  );
}

export function EventsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="events" className="py-24 border-t border-fmmaf-accent/10 bg-fmmaf-bg" suppressHydrationWarning>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-white text-center mb-4 uppercase" suppressHydrationWarning>
          Prochains événements
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-12 shadow-[0_0_24px_rgba(0,255,156,0.14)]" />
        <p className="text-center text-fmmaf-text-soft text-base leading-relaxed mb-12">
          Passage de grades, MMA League, tournois — consultez le calendrier fédéral.
        </p>
        <div className="space-y-4">
          {EVENTS.map((event) => {
            const isExpanded = expandedId === event.id;
            return (
              <div
                key={event.id}
                className="card-neon glass-panel border-l-4 border-l-fmmaf-accent rounded-r-da-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : event.id)}
                  className="w-full flex flex-col sm:flex-row sm:items-center gap-4 p-5 text-left"
                >
                  <span className="font-display text-fmmaf-accent text-xl font-bold tracking-wide shrink-0 min-w-[7rem]">
                    {event.date}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-white">
                      {event.title}
                    </h3>
                    <p className="text-fmmaf-text-muted text-sm mt-1">{event.location}</p>
                  </div>
                  <span className="flex items-center gap-2 shrink-0 text-sm font-bold text-fmmaf-accent">
                    {isExpanded ? "Masquer" : "Détails"}
                    <svg
                      className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>
                {isExpanded && (
                  <div className="px-5 pb-5">
                    <EventDetail />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
