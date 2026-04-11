// src/components/events-section.tsx
"use client";

import { useState } from "react";
import type { DesignId } from "@/lib/design-constants";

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

function EventDetailMain() {
  return (
    <div className="mt-6 pt-6 border-t border-zinc-700/50 space-y-4 text-zinc-400 text-sm leading-relaxed">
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
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-zinc-500">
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
        className="inline-block mt-4 px-6 py-2 bg-fmmaf-accent text-fmmaf-bg font-bold text-sm uppercase rounded hover:bg-fmmaf-accent-hover transition-colors"
      >
        Inscription →
      </a>
    </div>
  );
}

function EventDetailV2() {
  return (
    <div className="mt-6 pt-6 border-t border-zinc-300 space-y-4 text-zinc-900 text-sm leading-relaxed">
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
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-zinc-900">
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
        className="mt-4 inline-block rounded px-6 py-2 text-sm font-bold uppercase text-white transition-colors bg-fmmaf-accent hover:bg-fmmaf-accent-hover"
      >
        Inscription →
      </a>
    </div>
  );
}

function EventDetailV3() {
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

function EventsMain() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="events" className="py-24 bg-[var(--color-bg)]" suppressHydrationWarning>
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-outline text-center mb-4 uppercase">
          Prochains événements
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-16 shadow-fmmaf-accent-line" />
        <p className="text-center text-zinc-400 mb-12">
          Passage de grades, MMA League, tournois — consultez le calendrier fédéral.
        </p>
        <div className="space-y-4">
          {EVENTS.map((event) => {
            const isExpanded = expandedId === event.id;
            return (
              <div
                key={event.id}
                className="bg-fmmaf-bg-elevated border-l-4 border-fmmaf-accent rounded-r-lg overflow-hidden transition-colors hover:bg-zinc-800/50"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : event.id)}
                  className="w-full min-w-0 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 text-left"
                >
                  <span className="font-display text-fmmaf-accent text-lg sm:text-xl font-bold tracking-wide shrink-0 sm:min-w-[6.5rem]">
                    {event.date}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-zinc-200 break-words">
                      {event.title}
                    </h3>
                    <p className="text-zinc-500 text-sm mt-1">{event.location}</p>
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
                    <EventDetailMain />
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

function EventsV2() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="events" className="py-24 bg-[var(--color-bg)]" suppressHydrationWarning>
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-zinc-900 text-center mb-4 uppercase">
          Prochains événements
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-16 shadow-fmmaf-accent-line" />
        <p className="text-center text-zinc-900 mb-12">
          Passage de grades, MMA League, tournois — consultez le calendrier fédéral.
        </p>
        <div className="space-y-4">
          {EVENTS.map((event) => {
            const isExpanded = expandedId === event.id;
            return (
              <div
                key={event.id}
                className="bg-white border-l-4 border-fmmaf-accent rounded-r-lg overflow-hidden transition-colors hover:bg-zinc-50 border border-zinc-200"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : event.id)}
                  className="w-full min-w-0 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 text-left"
                >
                  <span className="font-display text-fmmaf-accent text-lg sm:text-xl font-bold tracking-wide shrink-0 sm:min-w-[6.5rem]">
                    {event.date}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-zinc-900 break-words">
                      {event.title}
                    </h3>
                    <p className="text-zinc-900 text-sm mt-1">{event.location}</p>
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
                    <EventDetailV2 />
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

function EventsV3() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="events" className="py-24 border-t border-white/[0.08]" suppressHydrationWarning>
      <div className="max-w-6xl mx-auto px-safe-page sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-white text-center mb-4 uppercase" suppressHydrationWarning>
          Prochains événements
        </h2>
        <div className="w-24 h-1 bg-fmmaf-accent mx-auto mb-12 shadow-fmmaf-accent-line" />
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
                  className="w-full min-w-0 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-5 text-left"
                >
                  <span className="font-display text-fmmaf-accent text-lg sm:text-xl font-bold tracking-wide shrink-0 sm:min-w-[6.5rem]">
                    {event.date}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-base sm:text-lg font-bold text-white break-words">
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
                    <EventDetailV3 />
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

interface EventsSectionProps {
  design: DesignId;
}

export function EventsSection({ design }: EventsSectionProps) {
  if (design === "main") return <EventsMain />;
  if (design === "v2") return <EventsV2 />;
  return <EventsV3 />;
}
