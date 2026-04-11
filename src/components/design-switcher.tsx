// src/components/design-switcher.tsx
"use client";

import { useLayoutEffect, useState } from "react";
import { DESIGN_COOKIE, DESIGN_LABELS, DESIGN_SHORT, type DesignId } from "@/lib/design-constants";

interface DesignSwitcherProps {
  current: DesignId;
}

const ORDER: DesignId[] = ["main", "v2", "v3"];

export function DesignSwitcher({ current }: DesignSwitcherProps) {
  const [isClient, setIsClient] = useState(false);

  useLayoutEffect(() => {
    setIsClient(true);
  }, []);

  function pickDesign(next: DesignId) {
    if (next === current) return;
    document.cookie = `${DESIGN_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    window.location.reload();
  }

  if (!isClient) return null;

  return (
    <div
      className="fixed z-[100] bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 w-auto max-w-md mx-auto sm:left-auto sm:right-6 sm:mx-0 sm:max-w-sm"
      role="region"
      aria-label="Choix de la maquette"
    >
      <div className="rounded-2xl border border-white/[0.12] bg-zinc-950/85 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.04)_inset] backdrop-blur-xl">
        <div className="mb-2 flex items-center justify-between gap-3 px-0.5">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-6 w-1 rounded-full bg-fmmaf-accent shadow-[0_0_12px_var(--fmmaf-accent-glow)]"
              aria-hidden
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-fmmaf-text-muted">
                Maquette
              </span>
              <span className="hidden text-[11px] text-fmmaf-text-soft sm:block">
                Trois palettes de couleurs
              </span>
            </div>
          </div>
        </div>

        <div
          className="flex rounded-xl bg-black/50 p-1 ring-1 ring-white/[0.06]"
          role="tablist"
          aria-label="Palettes de couleurs"
        >
          {ORDER.map((id) => {
            const isActive = current === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                title={DESIGN_LABELS[id]}
                onClick={() => pickDesign(id)}
                className={[
                  "relative min-w-0 flex-1 rounded-lg px-2.5 py-2 text-center font-display text-xs font-bold uppercase tracking-wide transition-all duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fmmaf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
                  isActive
                    ? "bg-fmmaf-accent text-fmmaf-bg shadow-[0_0_20px_var(--fmmaf-accent-glow)]"
                    : "text-fmmaf-text-muted hover:bg-white/[0.06] hover:text-fmmaf-text-soft",
                ].join(" ")}
              >
                <span className="block truncate">{DESIGN_SHORT[id]}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-2 hidden px-0.5 text-[10px] leading-snug text-fmmaf-text-muted sm:block">
          {DESIGN_LABELS[current]}
        </p>
      </div>
    </div>
  );
}
