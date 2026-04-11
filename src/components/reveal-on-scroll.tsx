// src/components/reveal-on-scroll.tsx
"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";

type RevealVariant = "fade-up" | "fade" | "slide-left" | "slide-right" | "scale";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  keepVisible?: boolean;
}

const variantClass: Record<RevealVariant, string> = {
  "fade-up": "reveal reveal--fade-up",
  fade: "reveal reveal--fade",
  "slide-left": "reveal reveal--slide-left",
  "slide-right": "reveal reveal--slide-right",
  scale: "reveal reveal--scale",
};

export function RevealOnScroll({
  children,
  className = "",
  variant = "fade-up",
  keepVisible = false,
}: RevealOnScrollProps) {
  const { ref, isVisible } = useReveal({ keepVisible });

  return (
    <div
      ref={ref}
      className={[variantClass[variant], isVisible ? "reveal--visible" : "", "min-w-0", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
