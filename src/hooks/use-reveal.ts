// src/hooks/use-reveal.ts
"use client";

import { useLayoutEffect, useRef, useState } from "react";

const defaultOptions: IntersectionObserverInit = {
  root: null,
  rootMargin: "0px 0px -48px 0px",
  threshold: 0.08,
};

interface UseRevealOptions {
  /**
   * Si true : une fois visible, ne repasse pas en état masqué quand le bloc sort du viewport.
   */
  keepVisible?: boolean;
}

function isElementRoughlyInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  const vh = typeof window !== "undefined" ? window.innerHeight : 0;
  return rect.top < vh && rect.bottom > 0;
}

export function useReveal(options: UseRevealOptions = {}) {
  const { keepVisible = false } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const pendingRaf = useRef<{ r1: number; r2: number }>({ r1: 0, r2: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (isElementRoughlyInViewport(el)) {
      setIsVisible(true);
    }

    function cancelRevealRaf() {
      cancelAnimationFrame(pendingRaf.current.r1);
      cancelAnimationFrame(pendingRaf.current.r2);
      pendingRaf.current.r1 = 0;
      pendingRaf.current.r2 = 0;
    }

    const obs = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) {
        cancelRevealRaf();
        pendingRaf.current.r1 = requestAnimationFrame(() => {
          pendingRaf.current.r2 = requestAnimationFrame(() => {
            setIsVisible(true);
          });
        });
        return;
      }
      cancelRevealRaf();
      if (!keepVisible) setIsVisible(false);
    }, defaultOptions);

    obs.observe(el);
    return () => {
      cancelRevealRaf();
      obs.disconnect();
    };
  }, [keepVisible]);

  return { ref, isVisible };
}
